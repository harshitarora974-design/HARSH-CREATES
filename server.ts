import express from "express";
import path from "path";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { z } from "zod";
import { createServer as createViteServer } from "vite";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { isAdminEmail } from "./src/config.ts";
import { 
  getOrCreateUser, 
  getUserByUid, 
  getAllUsers, 
  updateUserPhone 
} from "./src/db/users.ts";
import { 
  createInquiry, 
  getInquiriesByUserId, 
  getAllInquiries, 
  updateInquiryStatus, 
  deleteInquiry 
} from "./src/db/inquiries.ts";

// Validation Schemas
const syncUserSchema = z.object({
  name: z.string().max(200).optional().nullable(),
  photoURL: z.string().max(2000).optional().nullable(),
  phoneNumber: z.string().max(50).optional().nullable(),
  authProvider: z.string().max(50).optional().nullable()
});

const updatePhoneSchema = z.object({
  phoneNumber: z.string().min(1, "Phone number is required").max(30)
});

const createInquirySchema = z.object({
  userName: z.string().min(1, "Name is required").max(100),
  userEmail: z.string().email("Valid email required").max(100).optional(),
  userPhone: z.string().min(1, "Phone is required").max(30),
  businessName: z.string().max(150).optional(),
  websiteType: z.string().min(1).max(100),
  description: z.string().min(10, "Please provide a detailed description").max(3000),
  requiredFeatures: z.array(z.string().max(100)).max(20).default([]),
  budget: z.string().min(1).max(100),
  preferredContactMethod: z.string().min(1).max(50)
});

const updateInquirySchema = z.object({
  status: z.enum(['New', 'In Review', 'Contacted', 'In Progress', 'Completed', 'Cancelled']),
  adminNotes: z.string().max(2000).optional()
});

async function startServer() {
  const app = express();
  app.set("trust proxy", 1);
  const PORT = 3000;

  // Basic security headers
  app.use(
    helmet({
      contentSecurityPolicy: false, // Vite inline scripts & dev compatibility
      crossOriginEmbedderPolicy: false
    })
  );

  app.use(express.json({ limit: "1mb" }));

  // Global Rate Limiter (15 minutes, max 300 requests per IP)
  const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests from this IP, please try again later." }
  });
  app.use("/api/", globalLimiter);

  // Strict Rate Limiter for Inquiries (15 minutes, max 20 creations per IP)
  const inquiryLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { error: "Too many inquiries submitted from this IP. Please wait before submitting again." }
  });

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Auth Methods Endpoint
  app.get("/api/auth/methods", (_req, res) => {
    res.json({
      supportedMethods: ["email_password", "google"],
      status: "active"
    });
  });

  // User Endpoints
  app.post("/api/users/sync", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const parseResult = syncUserSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid payload", details: parseResult.error.format() });
      }

      // STRICT AUTH: Identity attributes MUST come strictly from the verified token
      const authenticatedUid = req.user.uid;
      const authenticatedEmail = req.user.email || "";

      const tokenProvider = req.user.firebase?.sign_in_provider;
      const { name, photoURL, phoneNumber, authProvider } = parseResult.data;
      const effectiveProvider = tokenProvider || authProvider || 'password';

      const user = await getOrCreateUser(
        authenticatedUid, 
        authenticatedEmail, 
        name || undefined, 
        photoURL || undefined, 
        phoneNumber || undefined,
        effectiveProvider
      );

      res.json(user);
    } catch (error: any) {
      console.error("Error syncing user:", error);
      res.status(500).json({ error: "Failed to sync user" });
    }
  });

  app.get("/api/users/me", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const user = await getUserByUid(req.user.uid);
      if (!user) {
        return res.status(404).json({ error: "User profile not found" });
      }
      res.json(user);
    } catch (error: any) {
      console.error("Error getting user profile:", error);
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  app.put("/api/users/phone", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const parseResult = updatePhoneSchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid phone number input" });
      }

      const updated = await updateUserPhone(req.user.uid, parseResult.data.phoneNumber);
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating phone:", error);
      res.status(500).json({ error: "Failed to update phone" });
    }
  });

  app.get("/api/users", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user || !isAdminEmail(req.user.email)) {
        return res.status(403).json({ error: "Admin access required" });
      }
      const usersList = await getAllUsers();
      res.json(usersList);
    } catch (error: any) {
      console.error("Error fetching users list:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  // Inquiry Endpoints
  app.post("/api/inquiries", inquiryLimiter, requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const parseResult = createInquirySchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ 
          error: "Invalid inquiry submission", 
          details: parseResult.error.flatten().fieldErrors 
        });
      }

      const data = parseResult.data;

      // Ensure userEmail comes from token if available, fallback to input email
      const verifiedEmail = req.user.email || data.userEmail || "";

      const inquiry = await createInquiry({
        userId: req.user.uid,
        userName: data.userName,
        userEmail: verifiedEmail,
        userPhone: data.userPhone,
        businessName: data.businessName,
        websiteType: data.websiteType,
        description: data.description,
        requiredFeatures: data.requiredFeatures,
        budget: data.budget,
        preferredContactMethod: data.preferredContactMethod
      });

      res.status(201).json(inquiry);
    } catch (error: any) {
      console.error("Error creating inquiry:", error);
      res.status(500).json({ error: "Failed to create inquiry" });
    }
  });

  app.get("/api/inquiries/my", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Unauthorized" });
      }
      const myInquiries = await getInquiriesByUserId(req.user.uid);
      res.json(myInquiries);
    } catch (error: any) {
      console.error("Error fetching my inquiries:", error);
      res.status(500).json({ error: "Failed to fetch inquiries" });
    }
  });

  app.get("/api/inquiries", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user || !isAdminEmail(req.user.email)) {
        return res.status(403).json({ error: "Admin access required" });
      }
      const allInquiries = await getAllInquiries();
      res.json(allInquiries);
    } catch (error: any) {
      console.error("Error fetching all inquiries:", error);
      res.status(500).json({ error: "Failed to fetch inquiries" });
    }
  });

  app.put("/api/inquiries/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user || !isAdminEmail(req.user.email)) {
        return res.status(403).json({ error: "Admin access required" });
      }
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid inquiry ID" });
      }

      const parseResult = updateInquirySchema.safeParse(req.body);
      if (!parseResult.success) {
        return res.status(400).json({ error: "Invalid update payload" });
      }

      const { status, adminNotes } = parseResult.data;

      const updated = await updateInquiryStatus(id, status, adminNotes);
      if (!updated) {
        return res.status(404).json({ error: "Inquiry not found" });
      }
      res.json(updated);
    } catch (error: any) {
      console.error("Error updating inquiry:", error);
      res.status(500).json({ error: "Failed to update inquiry" });
    }
  });

  app.delete("/api/inquiries/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      if (!req.user || !isAdminEmail(req.user.email)) {
        return res.status(403).json({ error: "Admin access required" });
      }
      const id = parseInt(req.params.id, 10);
      if (isNaN(id)) {
        return res.status(400).json({ error: "Invalid inquiry ID" });
      }

      const deleted = await deleteInquiry(id);
      if (!deleted) {
        return res.status(404).json({ error: "Inquiry not found" });
      }
      res.json({ success: true, deleted });
    } catch (error: any) {
      console.error("Error deleting inquiry:", error);
      res.status(500).json({ error: "Failed to delete inquiry" });
    }
  });

  // Centralized Error Handling Middleware
  app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error("Unhandled API Error:", err);
    res.status(err.status || 500).json({ 
      error: process.env.NODE_ENV === "production" ? "Internal server error" : (err.message || "Internal server error") 
    });
  });

  // Vite middleware for development vs Static serving in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
