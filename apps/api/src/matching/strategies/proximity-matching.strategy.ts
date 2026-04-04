import { Injectable } from '@nestjs/common';
import { IMatchingStrategy, MatchResult } from '../interfaces/matching-strategy.interface';
import { Shop } from '../../shops/entities/shop.entity';
import { Fixer } from '../../fixers/entities/fixer.entity';
import { RepairRequest } from '../../repair-requests/entities/repair-request.entity';

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

@Injectable()
export class ProximityMatchingStrategy implements IMatchingStrategy {
  findBestMatches(request: RepairRequest, shops: Shop[], _fixers: Fixer[]): MatchResult[] {
    return shops
      .filter((s) => s.lat && s.lng)
      .map((shop) => {
        const distanceKm = haversineKm(0, 0, Number(shop.lat), Number(shop.lng));
        const distanceScore = Math.max(0, 1 - distanceKm / 50);
        const ratingScore = shop.rating / 5;
        return { shopId: shop.id, score: distanceScore * 0.7 + ratingScore * 0.3, distanceKm, ratingScore, specialtyScore: 0 };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }
}
