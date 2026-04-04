import { IsArray, IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DeviceCondition, DeliveryType } from '@fixie/shared';

export class CreateRepairRequestDto {
  @ApiPropertyOptional() @IsUUID() @IsOptional() deviceModelId?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() customDeviceName?: string;
  @ApiProperty({ enum: DeviceCondition }) @IsEnum(DeviceCondition) condition: DeviceCondition;
  @ApiProperty() @IsString() @IsNotEmpty() issueDescription: string;
  @ApiPropertyOptional({ type: [String] }) @IsArray() @IsOptional() photos?: string[];
  @ApiProperty({ enum: DeliveryType }) @IsEnum(DeliveryType) deliveryType: DeliveryType;
}
