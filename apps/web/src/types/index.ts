// Re-export all shared types for use in the web app
export * from '@fixie/shared';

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
