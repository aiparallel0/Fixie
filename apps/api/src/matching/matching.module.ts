import { Module } from '@nestjs/common';
import { MatchingService } from './matching.service';
import { ShopsModule } from '../shops/shops.module';
import { FixersModule } from '../fixers/fixers.module';
import { RepairRequestsModule } from '../repair-requests/repair-requests.module';
import { ProximityMatchingStrategy } from './strategies/proximity-matching.strategy';
import { WeightedMatchingStrategy } from './strategies/weighted-matching.strategy';

@Module({
  imports: [ShopsModule, FixersModule, RepairRequestsModule],
  providers: [MatchingService, ProximityMatchingStrategy, WeightedMatchingStrategy],
  exports: [MatchingService],
})
export class MatchingModule {}
