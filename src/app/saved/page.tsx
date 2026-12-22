import type { Metadata } from "next";
import { Page } from "@/components/page";
import { SavedView } from "@/components/shop/saved-view";

export const metadata: Metadata = { title: "Saved", description: "The products you saved on this device." };

export default function SavedPage() {
  return (
    <Page>
      <SavedView />
    </Page>
  );
}
