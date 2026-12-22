import type { Metadata } from "next";
import { Page } from "@/components/page";
import { creditUrl, photos, type Photo } from "@/lib/photos";

export const metadata: Metadata = { title: "Photo credits", description: "The photographers behind the photos." };

export default function CreditsPage() {
  const byPhotographer = new Map<string, Photo[]>();
  for (const photo of Object.values(photos)) {
    byPhotographer.set(photo.photographer, [...(byPhotographer.get(photo.photographer) ?? []), photo]);
  }
  const credits = [...byPhotographer].sort(([a], [b]) => a.localeCompare(b));

  return (
    <Page className="gutter pt-8 pb-24 lg:pt-14">
      <h1 className="cut text-[clamp(2.5rem,7.5vw,7.5rem)] leading-[0.88]">Photo credits</h1>
      <p className="mt-8 max-w-2xl text-xl">
        All photos are from{" "}
        <a href={creditUrl("https://unsplash.com/")} className="underline underline-offset-4">
          Unsplash
        </a>
        . The people in them have no connection to this project.
      </p>
      <ul className="mt-14 columns-1 gap-10 sm:columns-2 lg:columns-3">
        {credits.map(([name, list]) => (
          <li key={name} className="mb-5 break-inside-avoid">
            <a href={creditUrl(list[0].profile)} className="font-semibold underline underline-offset-4">
              {name}
            </a>
            <p className="flex flex-wrap gap-x-3">
              {list.map((photo, index) => (
                <a key={photo.id} href={creditUrl(photo.page)} className="py-1 hover:underline">
                  Photo {index + 1}
                  <span className="sr-only"> by {name}</span>
                </a>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Page>
  );
}
