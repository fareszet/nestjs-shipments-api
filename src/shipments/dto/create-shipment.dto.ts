import { IsString, IsNumber, IsOptional, IsBoolean } from 'class-validator';

export class CreateShipmentDto {
  @IsString()
  orderId: string;

  @IsOptional()
  @IsNumber()
  weigh?: number;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;
}