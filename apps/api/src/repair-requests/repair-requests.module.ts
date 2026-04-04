import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepairRequest } from './entities/repair-request.entity';
import { RepairRequestsController } from './repair-requests.controller';
import { RepairRequestsService } from './repair-requests.service';
import { RepairRequestsRepository } from './repair-requests.repository';

@Module({
  imports: [TypeOrmModule.forFeature([RepairRequest])],
  controllers: [RepairRequestsController],
  providers: [RepairRequestsService, RepairRequestsRepository],
  exports: [RepairRequestsService],
})
export class RepairRequestsModule {}
