export interface Shipment {
  number: number;
  orderId: string;
  weigh?: number | null;
  isAvailable: boolean;
}