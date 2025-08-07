import { CheckoutTicketsType } from "@/contexts/checkout-context";
import { isValidJSON } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface CartType {
  eventId: string;
  eventName: string;
  tickets: CheckoutTicketsType[];
}

export function useCart() {
  const [cart, setCart] = useState<CartType[]>([]);
  const pathname = usePathname();

  function getCart(): CartType[] {
    const cartString = sessionStorage.getItem("cart");
    if (cartString && isValidJSON(cartString)) {
      try {
        const parsed = JSON.parse(cartString);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      } catch {
        return [];
      }
    }
    return [];
  }

  function setAndPersistCart(updatedCart: CartType[]) {
    sessionStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  }

  function addItemToCart(item: CartType) {
    const currentCart = getCart();
    const exists = currentCart.some(
      (cartItem) => cartItem.eventId === item.eventId
    );

    if (!exists) {
      const updatedCart = [...currentCart, item];
      setAndPersistCart(updatedCart);
    }
  }

  function removeItemFromCart(eventId: string) {
    const currentCart = getCart();
    const updatedCart = currentCart.filter((item) => item.eventId !== eventId);
    setAndPersistCart(updatedCart);

    if (pathname.startsWith("/checkout")) {
      window.location.reload();
    }
  }

  function clearCart(updateValue = false) {
    sessionStorage.removeItem("cart");

    if (updateValue) {
      if (pathname.startsWith("/checkout")) {
        window.location.reload();
      }

      setAndPersistCart([]);
    }
  }

  function updateCart() {
    const currentCart = getCart();
    setAndPersistCart(currentCart);
  }

  useEffect(() => {
    const storedCart = getCart();
    setCart(storedCart);
  }, []);

  return {
    cart,
    addItemToCart,
    removeItemFromCart,
    clearCart,
    getCart,
    updateCart
  };
}
