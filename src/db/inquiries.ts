import { db } from './index.ts';
import { inquiries } from './schema.ts';
import { eq, desc } from 'drizzle-orm';

export interface CreateInquiryInput {
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  businessName?: string;
  websiteType: string;
  description: string;
  requiredFeatures: string[];
  budget: string;
  preferredContactMethod: string;
}

export async function createInquiry(input: CreateInquiryInput) {
  try {
    const now = new Date().toISOString();
    const result = await db.insert(inquiries)
      .values({
        userId: input.userId,
        userName: input.userName,
        userEmail: input.userEmail,
        userPhone: input.userPhone,
        businessName: input.businessName || 'N/A',
        websiteType: input.websiteType,
        description: input.description,
        requiredFeatures: JSON.stringify(input.requiredFeatures || []),
        budget: input.budget,
        preferredContactMethod: input.preferredContactMethod,
        status: 'New',
        createdAt: now,
        updatedAt: now,
      })
      .returning();

    const created = result[0];
    return {
      ...created,
      requiredFeatures: JSON.parse(created.requiredFeatures || '[]'),
    };
  } catch (error) {
    console.error('Error creating inquiry:', error);
    throw new Error('Failed to create inquiry', { cause: error });
  }
}

export async function getInquiriesByUserId(userId: string) {
  try {
    const results = await db.select()
      .from(inquiries)
      .where(eq(inquiries.userId, userId))
      .orderBy(desc(inquiries.createdAt));

    return results.map(row => ({
      ...row,
      requiredFeatures: JSON.parse(row.requiredFeatures || '[]'),
    }));
  } catch (error) {
    console.error('Error fetching user inquiries:', error);
    throw new Error('Failed to fetch user inquiries', { cause: error });
  }
}

export async function getAllInquiries() {
  try {
    const results = await db.select()
      .from(inquiries)
      .orderBy(desc(inquiries.createdAt));

    return results.map(row => ({
      ...row,
      requiredFeatures: JSON.parse(row.requiredFeatures || '[]'),
    }));
  } catch (error) {
    console.error('Error fetching all inquiries:', error);
    throw new Error('Failed to fetch inquiries', { cause: error });
  }
}

export async function updateInquiryStatus(id: number, status: string, adminNotes?: string) {
  try {
    const now = new Date().toISOString();
    const result = await db.update(inquiries)
      .set({
        status,
        adminNotes: adminNotes !== undefined ? adminNotes : inquiries.adminNotes,
        updatedAt: now,
      })
      .where(eq(inquiries.id, id))
      .returning();

    if (!result[0]) return null;

    const updated = result[0];
    return {
      ...updated,
      requiredFeatures: JSON.parse(updated.requiredFeatures || '[]'),
    };
  } catch (error) {
    console.error('Error updating inquiry status:', error);
    throw new Error('Failed to update inquiry status', { cause: error });
  }
}

export async function deleteInquiry(id: number) {
  try {
    const result = await db.delete(inquiries)
      .where(eq(inquiries.id, id))
      .returning();
    return result[0] || null;
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    throw new Error('Failed to delete inquiry', { cause: error });
  }
}
