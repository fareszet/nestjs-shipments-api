import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ShipmentDocument = Shipment & Document;

@Schema()
export class Shipment {
  @Prop({ required: true })
  orderId: string;

  @Prop()
  weight?: number;

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ required: true })
  number: number; // 👈 auto-generated
}

export const ShipmentSchema = SchemaFactory.createForClass(Shipment);