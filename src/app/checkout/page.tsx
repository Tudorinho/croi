import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Checkout", description: "A simulated checkout. Nothing is charged." };

export default function CheckoutPage() {
  return (
    <Page>
      <CheckoutView />
    </Page>
  );
}
