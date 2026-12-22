import type { Metadata } from "next";
import { OrderView } from "@/components/checkout/order-view";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Order placed", robots: { index: false } };

export default function OrderPage() {
  return (
    <Page>
      <OrderView />
    </Page>
  );
}
