import { db } from './index.ts';
import { users } from './schema.ts';
import { eq } from 'drizzle-orm';
import { isAdminEmail } from '../config.ts';

export async function getOrCreateUser(
  uid: string,
  email: string,
  displayName?: string,
  photoURL?: string,
  phoneNumber?: string,
  authProvider?: string
) {
  try {
    const isOwner = isAdminEmail(email);
    const role = isOwner ? 'admin' : 'customer';
    const now = new Date().toISOString();
    const provider = authProvider || 'password';

    const result = await db.insert(users)
      .values({
        uid,
        email,
        displayName: displayName || null,
        photoURL: photoURL || null,
        phoneNumber: phoneNumber || null,
        role,
        authProvider: provider,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          displayName: displayName || users.displayName,
          photoURL: photoURL || users.photoURL,
          phoneNumber: phoneNumber || users.phoneNumber,
          role: isOwner ? 'admin' : users.role,
          authProvider: provider,
          updatedAt: now,
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Error in getOrCreateUser:', error);
    throw new Error('Failed to synchronize user record', { cause: error });
  }
}

export async function getUserByUid(uid: string) {
  try {
    const result = await db.select().from(users).where(eq(users.uid, uid));
    return result[0] || null;
  } catch (error) {
    console.error('Error in getUserByUid:', error);
    throw new Error('Failed to fetch user', { cause: error });
  }
}

export async function getAllUsers() {
  try {
    const result = await db.select().from(users);
    return result;
  } catch (error) {
    console.error('Error in getAllUsers:', error);
    throw new Error('Failed to fetch users list', { cause: error });
  }
}

export async function updateUserPhone(uid: string, phoneNumber: string) {
  try {
    const now = new Date().toISOString();
    const result = await db.update(users)
      .set({ phoneNumber, updatedAt: now })
      .where(eq(users.uid, uid))
      .returning();
    return result[0] || null;
  } catch (error) {
    console.error('Error in updateUserPhone:', error);
    throw new Error('Failed to update phone number', { cause: error });
  }
}
