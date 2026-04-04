export enum ReviewTargetType {
  SHOP = 'SHOP',
  FIXER = 'FIXER',
}

export interface Review {
  id: string;
  authorId: string;
  targetId: string;
  targetType: ReviewTargetType;
  rating: number;
  comment: string;
  repairRequestId: string;
  createdAt: Date;
  updatedAt: Date;
}
