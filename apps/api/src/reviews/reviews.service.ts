import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/review.entity';
import { ReviewTargetType } from '@fixie/shared';
import { ShopsService } from '../shops/shops.service';
import { FixersService } from '../fixers/fixers.service';

export class CreateReviewDto {
  targetId: string;
  targetType: ReviewTargetType;
  rating: number;
  comment: string;
  repairRequestId?: string;
}

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private readonly repo: Repository<Review>,
    private readonly shopsService: ShopsService,
    private readonly fixersService: FixersService,
  ) {}

  async create(dto: CreateReviewDto, authorId: string): Promise<Review> {
    const review = this.repo.create({ ...dto, authorId });
    const saved = await this.repo.save(review);
    if (dto.targetType === ReviewTargetType.SHOP) {
      await this.shopsService.updateRating(dto.targetId, dto.rating);
    } else {
      await this.fixersService.updateRating(dto.targetId, dto.rating);
    }
    return saved;
  }

  async findByTarget(targetId: string, targetType: ReviewTargetType): Promise<Review[]> {
    return this.repo.find({ where: { targetId, targetType }, relations: ['author'], order: { createdAt: 'DESC' } });
  }

  async findById(id: string): Promise<Review> {
    const review = await this.repo.findOne({ where: { id } });
    if (!review) throw new NotFoundException(`Review ${id} not found`);
    return review;
  }
}
