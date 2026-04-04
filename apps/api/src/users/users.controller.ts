import {
  Controller,
  Get,
  Put,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
  Res,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { Response } from 'express';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdateFcmTokenDto } from './dto/update-fcm-token.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '@fixie/shared';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  findAll() {
    return this.usersService.findAll();
  }

  @Get('me')
  getMe(@Request() req) {
    return this.usersService.findById(req.user.id);
  }

  @Get('me/export')
  @ApiOperation({ summary: 'GDPR data export — returns all user data as JSON' })
  async exportMyData(@Request() req, @Res() res: Response) {
    const data = await this.usersService.exportUserData(req.user.id);
    res.setHeader('Content-Disposition', 'attachment; filename="fixie-data-export.json"');
    res.setHeader('Content-Type', 'application/json');
    return res.json(data);
  }

  @Delete('me')
  @ApiOperation({ summary: 'GDPR account deletion — soft-deletes and anonymises the account' })
  async deleteMyAccount(@Request() req) {
    await this.usersService.anonymiseAndDeactivate(req.user.id);
    return { message: 'Account deleted successfully' };
  }

  @Patch('me/fcm-token')
  @ApiOperation({ summary: 'Register or update the FCM device token for push notifications' })
  async updateFcmToken(@Request() req, @Body() dto: UpdateFcmTokenDto) {
    await this.usersService.updateFcmToken(req.user.id, dto.fcmToken);
    return { message: 'FCM token updated' };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserDto, @Request() req) {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}
