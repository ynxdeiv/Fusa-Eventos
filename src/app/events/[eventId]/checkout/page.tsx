import { TicketPurchaseFlow } from "@/app/events/[eventId]/checkout/_components/ticket-purchase-flow";

export default function BuyTicketPage() {
  return (
    <div className="xs:px-5 relative flex min-h-dvh w-full items-center justify-center px-0">
      <TicketPurchaseFlow />
    </div>
  );
}
