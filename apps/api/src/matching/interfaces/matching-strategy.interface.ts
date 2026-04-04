import { Shop } from '../../shops/entities/shop.entity';
import { Fixer } from '../../fixers/entities/fixer.entity';
import { RepairRequest } from '../../repair-requests/entities/repair-request.entity';

export interface MatchResult {
  shopId?: string;
  fixerId?: string;
  score: number;
  distanceKm?: number;
  ratingScore: number;
  specialtyScore: number;
}

export interface IMatchingStrategy {
  findBestMatches(request: RepairRequest, shops: Shop[], fixers: Fixer[]): MatchResult[];
}
