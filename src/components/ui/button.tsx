import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "flex items-center font-normal text-white justify-center whitespace-nowrap rounded-[10px] text-base transition-colors duration-300 disabled:pointer-events-none outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 px-5 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-secondary border-[3px] border-secondary hover:bg-secondary/90",
        outline:
          "border-[3px] border-blue bg-transparent hover:bg-blue hover:text-white",
        ghost: "bg-transparent border-0"
      },
      size: {
        default: "h-13",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
