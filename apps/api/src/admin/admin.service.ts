import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ShopsService } from '../shops/shops.service';
import { FixersService } from '../fixers/fixers.service';
import { RepairRequestsService } from '../repair-requests/repair-requests.service';
import { User } from '../users/entities/user.entity';
import { RepairStatus } from '@fixie/shared';

@Injectable()
export class AdminService {
  constructor(
    private readonly shopsService: ShopsService,
    private readonly fixersService: FixersService,
    private readonly repairRequestsService: RepairRequestsService,
    @InjectRepository(User) private readonly usersRepo: Repository<User>,
  ) {}

  async getPlatformStats() {
    const [totalUsers, pendingShops, pendingFixers, pendingRequests] = await Promise.all([
      this.usersRepo.count(),
      this.shopsService.findPending().then((s) => s.length),
      this.fixersService.findPending().then((f) => f.length),
      this.repairRequestsService.findByStatus(RepairStatus.PENDING).then((r) => r.length),
    ]);
    return { totalUsers, pendingShops, pendingFixers, pendingRequests };
  }

  async approveShop(id: string) { return this.shopsService.approve(id); }
  async rejectShop(id: string) { return this.shopsService.reject(id); }
  async approveFixer(id: string) { return this.fixersService.approve(id); }
  async rejectFixer(id: string) { return this.fixersService.reject(id); }
  async getPendingShops() { return this.shopsService.findPending(); }
  async getPendingFixers() { return this.fixersService.findPending(); }
  async getAllRequests() { return this.repairRequestsService.findAll(); }
}
