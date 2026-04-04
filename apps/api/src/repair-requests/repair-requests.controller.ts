import { Body, Controller, Get, Param, Post, Put, Request, UseGuards, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RepairRequestsService } from './repair-requests.service';
import { CreateRepairRequestDto } from './dto/create-repair-request.dto';
import { UpdateRepairRequestDto } from './dto/update-repair-request.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RepairStatus } from '@fixie/shared';

@ApiTags('repair-requests')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('repair-requests')
export class RepairRequestsController {
  constructor(private readonly service: RepairRequestsService) {}

  @Post()
  create(@Body() dto: CreateRepairRequestDto, @Request() req) {
    return this.service.create(dto, req.user.id);
  }

  @Get()
  findAll(@Query('status') status?: RepairStatus) {
    if (status) return this.service.findByStatus(status);
    return this.service.findAll();
  }

  @Get('my')
  findMy(@Request() req) { return this.service.findByCustomerId(req.user.id); }

  @Get(':id')
  findOne(@Param('id') id: string) { return this.service.findById(id); }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRepairRequestDto, @Request() req) {
    return this.service.update(id, dto, req.user.id);
  }

  @Put(':id/cancel')
  cancel(@Param('id') id: string, @Request() req) {
    return this.service.cancel(id, req.user.id);
  }
}
