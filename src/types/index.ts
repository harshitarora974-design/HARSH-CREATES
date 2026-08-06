export type UserRole = 'customer' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: UserRole;
  phoneNumber?: string;
  createdAt: string;
  updatedAt?: string;
}

export type InquiryStatus = 
  | 'New' 
  | 'Contacted' 
  | 'In Discussion' 
  | 'Accepted' 
  | 'In Development' 
  | 'Completed' 
  | 'Rejected';

export interface WebsiteInquiry {
  id?: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  businessName?: string;
  websiteType: string;
  description: string;
  requiredFeatures: string[];
  budget: string;
  preferredContactMethod: 'WhatsApp' | 'Phone Call' | 'Email';
  status: InquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  startingPrice?: string;
  iconName: string;
  popular?: boolean;
}
