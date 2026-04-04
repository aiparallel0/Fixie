import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { ShopsModule } from '../shops/shops.module';
import { FixersModule } from '../fixers/fixers.module';

@Module({
  imports: [TypeOrmModule.forFeature([Review]), ShopsModule, FixersModule],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
export class ReviewsModule {}
