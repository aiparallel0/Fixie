import { Injectable } from '@nestjs/common';
import { ShopsService } from '../shops/shops.service';
import { FixersService } from '../fixers/fixers.service';
import { RepairRequestsService } from '../repair-requests/repair-requests.service';
import { WeightedMatchingStrategy } from './strategies/weighted-matching.strategy';
import { MatchResult } from './interfaces/matching-strategy.interface';

@Injectable()
export class MatchingService {
  constructor(
    private readonly shopsService: ShopsService,
    private readonly fixersService: FixersService,
    private readonly repairRequestsService: RepairRequestsService,
    private readonly strategy: WeightedMatchingStrategy,
  ) {}

  async findMatches(requestId: string): Promise<MatchResult[]> {
    const request = await this.repairRequestsService.findById(requestId);
    const [shops, fixers] = await Promise.all([
      this.shopsService.findAll(),
      this.fixersService.findAll(),
    ]);
    return this.strategy.findBestMatches(request, shops, fixers);
  }

  async autoAssign(requestId: string): Promise<void> {
    const matches = await this.findMatches(requestId);
    if (!matches.length) return;
    const best = matches[0];
    await this.repairRequestsService.update(requestId, {
      assignedShopId: best.shopId,
      assignedFixerId: best.fixerId,
      status: 'MATCHED' as any,
    }, '');
  }
}
