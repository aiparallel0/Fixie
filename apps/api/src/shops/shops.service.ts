import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { ShopsRepository } from './shops.repository';
import { CreateShopDto } from './dto/create-shop.dto';
import { UpdateShopDto } from './dto/update-shop.dto';
import { Shop } from './entities/shop.entity';

@Injectable()
export class ShopsService {
  constructor(private readonly shopsRepository: ShopsRepository) {}

  async create(dto: CreateShopDto, ownerId: string): Promise<Shop> {
    return this.shopsRepository.create({ ...dto, ownerId, isApproved: false });
  }

  async findAll(): Promise<Shop[]> {
    return this.shopsRepository.findAll();
  }

  async findById(id: string): Promise<Shop> {
    const shop = await this.shopsRepository.findById(id);
    if (!shop) throw new NotFoundException(`Shop ${id} not found`);
    return shop;
  }

  async findByOwnerId(ownerId: string): Promise<Shop[]> {
    return this.shopsRepository.findByOwnerId(ownerId);
  }

  async findPending(): Promise<Shop[]> {
    return this.shopsRepository.findPending();
  }

  async update(id: string, dto: UpdateShopDto, userId: string): Promise<Shop> {
    const shop = await this.findById(id);
    if (shop.ownerId !== userId) throw new ForbiddenException('Not your shop');
    return this.shopsRepository.update(id, dto);
  }

  async approve(id: string): Promise<Shop> {
    const shop = await this.findById(id);
    shop.isApproved = true;
    return this.shopsRepository.save(shop);
  }

  async reject(id: string): Promise<Shop> {
    const shop = await this.findById(id);
    shop.isApproved = false;
    shop.isActive = false;
    return this.shopsRepository.save(shop);
  }

  async updateRating(id: string, rating: number): Promise<void> {
    const shop = await this.findById(id);
    const total = shop.rating * shop.reviewCount + rating;
    shop.reviewCount += 1;
    shop.rating = total / shop.reviewCount;
    await this.shopsRepository.save(shop);
  }
}
