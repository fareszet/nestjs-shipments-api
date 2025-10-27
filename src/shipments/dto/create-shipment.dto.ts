import { IsString, IsOptional, IsNumber, IsBoolean } from 'class-validator';

export class CreateShipmentDto {
  @IsString()
  orderId: string;

  @IsOptional()
  @IsNumber()
  weight?: number;

  @IsOptional()
  @IsBoolean()
  isAvailable?: boolean;
}