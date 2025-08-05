export interface PurchaseRequest {
  buyerEmail: string;
  buyerName: string;
  buyerCPF: string;
  items: {
    ticketTypeId: string;
    quantity: number;
  }[];
}
