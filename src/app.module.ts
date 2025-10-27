import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ShipmentsModule } from './shipments/shipments.module';

@Module({
  imports: [
    MongooseModule.forRoot(
  'mongodb+srv://fares:Asd%40%23123123123%23%40@cluster0.c3m5k1a.mongodb.net/shipments-db?retryWrites=true&w=majority'
),
    ShipmentsModule,
  ],
})
export class AppModule {}