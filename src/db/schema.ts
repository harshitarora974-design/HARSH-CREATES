import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  displayName: text('display_name'),
  photoURL: text('photo_url'),
  phoneNumber: text('phone_number'),
  role: text('role').notNull().default('customer'),
  authProvider: text('auth_provider').default('password'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at'),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  userId: text('user_id').notNull(), // Firebase Auth UID
  userName: text('user_name').notNull(),
  userEmail: text('user_email').notNull(),
  userPhone: text('user_phone').notNull(),
  businessName: text('business_name'),
  websiteType: text('website_type').notNull(),
  description: text('description').notNull(),
  requiredFeatures: text('required_features').notNull(), // JSON string array
  budget: text('budget').notNull(),
  preferredContactMethod: text('preferred_contact_method').notNull(),
  status: text('status').notNull().default('New'),
  adminNotes: text('admin_notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at'),
});
