import { useCart } from "@/hooks/use-cart";
import { CaretRight, Cart, ShoppingCartSimple, XCircleFill } from "../icons";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "../ui/dialog";
import { CartItem } from "./cart-item";
import { EmptyCart } from "./empty-cart";
import { formatCurrency } from "@/lib/utils";
import { Button } from "../ui/button";
import { DeleteCartItemDialog } from "./delete-item-cart-dialog";
import { useEffect, useState } from "react";

export function UserCart() {
  const [open, setOpen] = useState(false);
  const { cart, clearCart, removeItemFromCart, updateCart } = useCart();

  const total = cart.reduce(
    (prev, curr) =>
      prev +
      curr.tickets.reduce(
        (ticketPrev, ticketCurr) =>
          ticketPrev + ticketCurr.price * ticketCurr.quantity,
        0
      ),
    0
  );

  function handleBuyTickets() {
    window.location.href = "/checkout";
  }

  useEffect(() => {
    if (open) {
      updateCart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger type="button">
        <Cart />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="xs:top-20 xs:max-h-[80dvh] xs:max-w-[872px] xs:-translate-y-0 xs:rounded-[20px] max-h-dvh gap-[30px] overflow-y-auto rounded-[0px] border-transparent pb-14 lg:max-w-[1208px]"
      >
        <DialogHeader className="flex-row items-center justify-between pt-0">
          <div className="flex items-center gap-[10px]">
            <ShoppingCartSimple className="size-5 text-white sm:size-10" />
            <DialogTitle className="xs:text-xl text-base font-bold text-white sm:text-[2rem]">
              Carrinho de compras
            </DialogTitle>
          </div>
          <DialogClose>
            <XCircleFill className="xs:size-8 size-5" />
          </DialogClose>
        </DialogHeader>
        {cart && cart.length === 0 ? (
          <EmptyCart />
        ) : (
          <section className="flex flex-col gap-16 md:flex-row lg:pb-0">
            <div className="flex max-w-full flex-1 flex-col gap-5 md:max-w-[768px]">
              {cart?.map((item) => {
                return (
                  <CartItem
                    key={item.eventId}
                    eventId={item.eventId}
                    ticketTypes={item.tickets}
                    handleOnRemove={(id) => removeItemFromCart(id)}
                  />
                );
              })}
              <DeleteCartItemDialog
                description="Todos os itens do carrinho serão apagados."
                handleOnDelete={() => clearCart(true)}
              >
                <button
                  type="button"
                  className="self-end text-xs text-white underline"
                >
                  Remover todos os itens
                </button>
              </DeleteCartItemDialog>
            </div>

            <div className="bg-admin relative mx-auto flex w-full max-w-[300px] flex-col items-start gap-3 self-start rounded-[10px] px-[10px] py-5 md:max-w-[248px] md:items-start">
              <div className="flex w-full items-center justify-between gap-5 text-white md:justify-start">
                <span className="font-semibold">Total estimado</span>
                <b className="text-sm">{formatCurrency(total)}</b>
              </div>
              <p className="max-w-full pb-[10px] text-xs text-white md:max-w-[206px]">
                Seus ingressos serão enviados por e-mail após a confirmação do
                pagamento.
              </p>
              <Button
                onClick={handleBuyTickets}
                className="bg-secondary absolute -bottom-8 left-1/2 flex w-[160px] -translate-x-1/2 items-center gap-1 border-0 text-xl font-semibold disabled:bg-[#555555]"
              >
                Pagamento <CaretRight className="min-h-6 min-w-6" />
              </Button>
            </div>
          </section>
        )}
      </DialogContent>
    </Dialog>
  );
}
