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
export class WeightedMatchingStrategy implements IMatchingStrategy {
  findBestMatches(request: RepairRequest, shops: Shop[], fixers: Fixer[]): MatchResult[] {
    const deviceBrand = request.deviceModel?.brand?.toLowerCase() || '';
    const customerLat = Number(request.customerLat) || 0;
    const customerLng = Number(request.customerLng) || 0;

    const shopResults: MatchResult[] = shops
      .filter((s) => s.lat && s.lng && s.isApproved)
      .map((shop) => {
        const distanceKm = haversineKm(customerLat, customerLng, Number(shop.lat), Number(shop.lng));
        const distanceScore = Math.max(0, 1 - distanceKm / 100);
        const ratingScore = shop.rating / 5;
        const specialtyScore = shop.specialties.some(
          (sp) => sp.toLowerCase().includes(deviceBrand) || deviceBrand.includes(sp.toLowerCase()),
        ) ? 1 : 0;
        const score = distanceScore * 0.4 + ratingScore * 0.4 + specialtyScore * 0.2;
        return { shopId: shop.id, score, distanceKm, ratingScore, specialtyScore };
      });

    const fixerResults: MatchResult[] = fixers
      .filter((f) => f.isApproved && f.isAvailable && f.lat && f.lng)
      .map((fixer) => {
        const distanceKm = haversineKm(customerLat, customerLng, Number(fixer.lat), Number(fixer.lng));
        const distanceScore = Math.max(0, 1 - distanceKm / 30);
        const ratingScore = fixer.rating / 5;
        const specialtyScore = fixer.skills.some(
          (sk) => sk.toLowerCase().includes(deviceBrand),
        ) ? 1 : 0;
        const score = distanceScore * 0.4 + ratingScore * 0.4 + specialtyScore * 0.2;
        return { fixerId: fixer.id, score, distanceKm, ratingScore, specialtyScore };
      });

    return [...shopResults, ...fixerResults].sort((a, b) => b.score - a.score).slice(0, 10);
  }
}
