export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  FIXER = 'FIXER',
  SHOP_OWNER = 'SHOP_OWNER',
  ADMIN = 'ADMIN',
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  isEmailVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  repairRequestCount?: number;
  reviewCount?: number;
}
