import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { RepairRequestsRepository } from './repair-requests.repository';
import { CreateRepairRequestDto } from './dto/create-repair-request.dto';
import { UpdateRepairRequestDto } from './dto/update-repair-request.dto';
import { RepairRequest } from './entities/repair-request.entity';
import { RepairStatus } from '@fixie/shared';

@Injectable()
export class RepairRequestsService {
  constructor(private readonly repo: RepairRequestsRepository) {}

  async create(dto: CreateRepairRequestDto, customerId: string): Promise<RepairRequest> {
    return this.repo.create({ ...dto, customerId, status: RepairStatus.PENDING, photos: dto.photos || [] });
  }

  async findAll(): Promise<RepairRequest[]> { return this.repo.findAll(); }

  async findById(id: string): Promise<RepairRequest> {
    const req = await this.repo.findById(id);
    if (!req) throw new NotFoundException(`Repair request ${id} not found`);
    return req;
  }

  async findByCustomerId(customerId: string): Promise<RepairRequest[]> {
    return this.repo.findByCustomerId(customerId);
  }

  async findByShopId(shopId: string): Promise<RepairRequest[]> {
    return this.repo.findByShopId(shopId);
  }

  async findByStatus(status: RepairStatus): Promise<RepairRequest[]> {
    return this.repo.findByStatus(status);
  }

  async update(id: string, dto: UpdateRepairRequestDto, userId: string): Promise<RepairRequest> {
    const request = await this.findById(id);
    Object.assign(request, dto);
    if (dto.scheduledAt) request.scheduledAt = new Date(dto.scheduledAt);
    return this.repo.save(request);
  }

  async cancel(id: string, customerId: string): Promise<RepairRequest> {
    const request = await this.findById(id);
    if (request.customerId !== customerId) throw new ForbiddenException('Not your request');
    if (request.status === RepairStatus.IN_PROGRESS || request.status === RepairStatus.COMPLETED) {
      throw new ForbiddenException('Cannot cancel a request that is in progress or completed');
    }
    request.status = RepairStatus.CANCELLED;
    return this.repo.save(request);
  }
}
