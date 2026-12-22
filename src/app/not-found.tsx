import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page className="gutter grid content-center gap-8 py-24">
      <h1 className="cut cut-slim text-[clamp(4rem,17vw,16rem)] leading-[0.82]">Wrong size</h1>
      <p className="max-w-md text-lg">This page doesn’t exist, or it moved. The rest of the store is still here.</p>
      <div className="flex flex-wrap gap-2">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/shop/" variant="outline">
          Shop everything
        </ButtonLink>
      </div>
    </Page>
  );
}
