import { Controller, Get, Put, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@fixie/shared';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}
  @Get('stats') getStats() { return this.adminService.getPlatformStats(); }
  @Get('shops/pending') getPendingShops() { return this.adminService.getPendingShops(); }
  @Put('shops/:id/approve') approveShop(@Param('id') id: string) { return this.adminService.approveShop(id); }
  @Put('shops/:id/reject') rejectShop(@Param('id') id: string) { return this.adminService.rejectShop(id); }
  @Get('fixers/pending') getPendingFixers() { return this.adminService.getPendingFixers(); }
  @Put('fixers/:id/approve') approveFixer(@Param('id') id: string) { return this.adminService.approveFixer(id); }
  @Put('fixers/:id/reject') rejectFixer(@Param('id') id: string) { return this.adminService.rejectFixer(id); }
  @Get('repair-requests') getAllRequests() { return this.adminService.getAllRequests(); }
}
