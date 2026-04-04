import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RepairRequest } from './entities/repair-request.entity';
import { RepairStatus } from '@fixie/shared';

@Injectable()
export class RepairRequestsRepository {
  constructor(@InjectRepository(RepairRequest) private readonly repo: Repository<RepairRequest>) {}

  async create(data: Partial<RepairRequest>): Promise<RepairRequest> {
    return this.repo.save(this.repo.create(data));
  }

  async findAll(): Promise<RepairRequest[]> {
    return this.repo.find({ order: { createdAt: 'DESC' }, relations: ['customer', 'deviceModel', 'assignedShop'] });
  }

  async findById(id: string): Promise<RepairRequest | null> {
    return this.repo.findOne({ where: { id }, relations: ['customer', 'deviceModel', 'assignedShop', 'assignedFixer'] });
  }

  async findByCustomerId(customerId: string): Promise<RepairRequest[]> {
    return this.repo.find({ where: { customerId }, order: { createdAt: 'DESC' }, relations: ['deviceModel', 'assignedShop'] });
  }

  async findByShopId(shopId: string): Promise<RepairRequest[]> {
    return this.repo.find({ where: { assignedShopId: shopId }, order: { createdAt: 'DESC' } });
  }

  async findByStatus(status: RepairStatus): Promise<RepairRequest[]> {
    return this.repo.find({ where: { status }, order: { createdAt: 'DESC' } });
  }

  async save(request: RepairRequest): Promise<RepairRequest> {
    return this.repo.save(request);
  }
}
