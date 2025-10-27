import { Injectable } from '@nestjs/common';
import { CreateShipmentDto } from './dto/create-shipment.dto';
import { Shipment } from './interfaces/shipment.interface';

@Injectable()
export class ShipmentsService {
  private shipments: Shipment[] = [];
  private counter = 1;

  findAll(): Shipment[] {
    return this.shipments;
  }

  findOne(id: number): Shipment | undefined {
    return this.shipments.find(s => s.number === id);
  }

  create(dto: CreateShipmentDto): Shipment {
    const newShipment: Shipment = {
      number: this.counter++,
      orderId: dto.orderId,
      weigh: dto.weigh ?? null,
      isAvailable: dto.isAvailable ?? true,
    };
    this.shipments.push(newShipment);
    return newShipment;
  }
}