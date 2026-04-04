import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateShopDto {
  @ApiProperty() @IsString() @IsNotEmpty() name: string;
  @ApiProperty() @IsString() @IsNotEmpty() address: string;
  @ApiProperty() @IsString() @IsNotEmpty() city: string;
  @ApiProperty() @IsString() @IsNotEmpty() state: string;
  @ApiProperty() @IsString() @IsNotEmpty() postalCode: string;
  @ApiPropertyOptional() @IsString() @IsOptional() country?: string;
  @ApiPropertyOptional() @IsNumber() @IsOptional() lat?: number;
  @ApiPropertyOptional() @IsNumber() @IsOptional() lng?: number;
  @ApiProperty() @IsString() @IsNotEmpty() phone: string;
  @ApiProperty() @IsEmail() @IsNotEmpty() email: string;
  @ApiPropertyOptional() @IsString() @IsOptional() website?: string;
  @ApiPropertyOptional() @IsArray() @IsOptional() specialties?: string[];
  @ApiPropertyOptional() @IsOptional() hours?: Record<string, any>;
}
