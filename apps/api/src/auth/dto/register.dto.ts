import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { UserRole } from '@fixie/shared';

export class RegisterDto {
  @ApiProperty() @IsEmail() @IsNotEmpty() email: string;
  @ApiProperty() @IsString() @MinLength(8) password: string;
  @ApiProperty() @IsString() @IsNotEmpty() firstName: string;
  @ApiProperty() @IsString() @IsNotEmpty() lastName: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiPropertyOptional({ enum: [UserRole.CUSTOMER, UserRole.FIXER, UserRole.SHOP_OWNER] })
  @IsEnum([UserRole.CUSTOMER, UserRole.FIXER, UserRole.SHOP_OWNER])
  @IsOptional()
  role?: UserRole;
}
