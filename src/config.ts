// Centralized Configuration

export const ADMIN_EMAIL = (
  typeof process !== 'undefined' && process.env && process.env.ADMIN_EMAIL
    ? process.env.ADMIN_EMAIL
    : 'harshitarora974@gmail.com'
).toLowerCase();

export const isAdminEmail = (email?: string | null): boolean => {
  if (!email) return false;
  return email.trim().toLowerCase() === ADMIN_EMAIL;
};
