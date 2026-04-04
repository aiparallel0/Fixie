// Re-export all shared types — explicit paths so Rollup can resolve enums
export * from '@fixie/shared/types/user.types';
export * from '@fixie/shared/types/device.types';
export * from '@fixie/shared/types/repair.types';
export * from '@fixie/shared/types/shop.types';
export * from '@fixie/shared/types/fixer.types';
export * from '@fixie/shared/types/review.types';

// Frontend-specific augmented types
export interface ApiError {
  success: false;
  statusCode: number;
  message: string;
  timestamp: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface RepairStep {
  id: number;
  title: string;
  completed: boolean;
}
