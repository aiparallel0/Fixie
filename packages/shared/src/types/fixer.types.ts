export interface Fixer {
  id: string;
  userId: string;
  bio: string;
  skills: string[];
  certifications: string[];
  isApproved: boolean;
  isAvailable: boolean;
  rating: number;
  reviewCount: number;
  completedRepairs: number;
  hourlyRate?: number;
  serviceRadius?: number;
  lat?: number;
  lng?: number;
  createdAt: Date;
  updatedAt: Date;
}
