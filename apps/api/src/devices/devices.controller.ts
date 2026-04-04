import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { DevicesService } from './devices.service';
import { DeviceType } from '@fixie/shared';

@ApiTags('devices')
@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}
  @Get() findAll(@Query('type') type?: DeviceType) {
    if (type) return this.devicesService.findByType(type);
    return this.devicesService.findAll();
  }
  @Get('search') search(@Query('q') q: string) { return this.devicesService.search(q); }
  @Get(':id') findOne(@Param('id') id: string) { return this.devicesService.findById(id); }
}
