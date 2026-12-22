"use client";

import { motion } from "motion/react";
import { ButtonLink } from "@/components/button";
import { OrderLines } from "@/components/checkout/order-lines";
import { formatPrice } from "@/lib/pricing";
import { useUi } from "@/store/ui";

export function OrderView() {
  const order = useUi((state) => state.order);

  if (!order) {
    return (
      <div className="gutter space-y-6 pt-14 pb-24">
        <h1 className="cut cut-loose text-[clamp(2.25rem,6vw,5rem)]">No recent order</h1>
        <p className="text-lg">Demo orders are forgotten as soon as the page is reloaded.</p>
        <ButtonLink href="/shop/">Shop everything</ButtonLink>
      </div>
    );
  }

  return (
    <div className="gutter pt-8 pb-24 lg:pt-14">
      <motion.h1
        initial={{ fontStretch: "50%" }}
        animate={{ fontStretch: "150%" }}
        transition={{ duration: 1.4, delay: 0.5, ease: [0.76, 0, 0.18, 1] }}
        className="cut text-[clamp(2.4rem,9.4vw,10rem)] leading-[0.85] whitespace-nowrap transition-none"
      >
        That’s a fit
      </motion.h1>
      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-lg space-y-6 text-lg">
          <p>
            Thanks, {order.firstName}. Demo order {order.number} is in. In a real store it would reach you in{" "}
            {order.delivery.toLowerCase()}; here, nothing was sent and nothing was charged.
          </p>
          <ButtonLink href="/">Back to the store</ButtonLink>
        </div>
        <div className="bg-white p-5 lg:p-7">
          <OrderLines lines={order.lines} />
          <p className="mt-6 flex justify-between border-t border-oxblood/20 pt-5 text-xl font-semibold">
            Total <span className="tabular-nums">{formatPrice(order.total)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
