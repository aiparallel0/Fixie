import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Shop } from './entities/shop.entity';

@Injectable()
export class ShopsRepository {
  constructor(@InjectRepository(Shop) private readonly repo: Repository<Shop>) {}

  async create(data: Partial<Shop>): Promise<Shop> {
    return this.repo.save(this.repo.create(data));
  }

  async findAll(): Promise<Shop[]> {
    return this.repo.find({ where: { isActive: true, isApproved: true } });
  }

  async findPending(): Promise<Shop[]> {
    return this.repo.find({ where: { isApproved: false, isActive: true } });
  }

  async findById(id: string): Promise<Shop | null> {
    return this.repo.findOne({ where: { id } });
  }

  async findByOwnerId(ownerId: string): Promise<Shop[]> {
    return this.repo.find({ where: { ownerId } });
  }

  async update(id: string, data: Partial<Shop>): Promise<Shop> {
    await this.repo.update(id, data);
    return this.repo.findOne({ where: { id } });
  }

  async save(shop: Shop): Promise<Shop> {
    return this.repo.save(shop);
  }
}
