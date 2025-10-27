import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Shipment, ShipmentDocument } from './shipment.schema';
import { CreateShipmentDto } from './dto/create-shipment.dto';

@Injectable()
export class ShipmentsService {
  constructor(@InjectModel(Shipment.name) private shipmentModel: Model<ShipmentDocument>) {}

  async findAll(): Promise<Shipment[]> {
    return this.shipmentModel.find().exec();
  }

  async findOne(id: string): Promise<Shipment | null> {
    return this.shipmentModel.findById(id).exec();
  }

  async create(dto: CreateShipmentDto): Promise<Shipment> {
  
  const lastShipment = await this.shipmentModel
    .findOne()
    .sort({ number: -1 })
    .exec();

  
  const lastNumber = lastShipment?.number ?? 0;
  const nextNumber = typeof lastNumber === 'number' ? lastNumber + 1 : 1;

  
  const createdShipment = new this.shipmentModel({
    orderId: dto.orderId,
    weight: dto.weight,
    isAvailable: dto.isAvailable ?? true,
    number: nextNumber,
  });

  return createdShipment.save();
}

}