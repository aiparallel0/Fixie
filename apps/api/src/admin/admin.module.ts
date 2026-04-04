import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { ShopsModule } from '../shops/shops.module';
import { FixersModule } from '../fixers/fixers.module';
import { RepairRequestsModule } from '../repair-requests/repair-requests.module';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User]), ShopsModule, FixersModule, RepairRequestsModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
