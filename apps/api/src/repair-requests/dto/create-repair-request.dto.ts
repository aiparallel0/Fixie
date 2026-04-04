import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID, Max, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DeviceCondition, DeliveryType } from '@fixie/shared';

export class CreateRepairRequestDto {
  @ApiPropertyOptional() @IsUUID() @IsOptional() deviceModelId?: string;
  @ApiPropertyOptional() @IsString() @IsOptional() customDeviceName?: string;
  @ApiProperty({ enum: DeviceCondition }) @IsEnum(DeviceCondition) condition: DeviceCondition;
  @ApiProperty() @IsString() @IsNotEmpty() issueDescription: string;
  @ApiPropertyOptional({ type: [String] }) @IsArray() @IsOptional() photos?: string[];
  @ApiProperty({ enum: DeliveryType }) @IsEnum(DeliveryType) deliveryType: DeliveryType;
  @ApiPropertyOptional({ description: 'Customer latitude for proximity matching' })
  @IsNumber() @Min(-90) @Max(90) @IsOptional() customerLat?: number;
  @ApiPropertyOptional({ description: 'Customer longitude for proximity matching' })
  @IsNumber() @Min(-180) @Max(180) @IsOptional() customerLng?: number;
}
