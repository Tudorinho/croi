import Image from "next/image";
import type { CSSProperties } from "react";
import { photos, shotSrc, type Shot } from "@/lib/photos";

type PhotoProps = {
  shot: Shot;
  alt: string;
  sizes: string;
  /** Crop as "width:height". Leave it out to get the whole photo, cropped by CSS. */
  ratio?: string;
  className?: string;
  priority?: boolean;
  style?: CSSProperties;
};

/** Fills its (positioned) parent. The photo's own average colour shows until it loads. */
export function Photo({ shot, alt, sizes, ratio, className = "", priority = false, style }: PhotoProps) {
  const photo = photos[shot.photo];

  return (
    <Image
      src={ratio ? shotSrc(shot, ratio) : photo.src}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      fetchPriority={priority ? "high" : undefined}
      draggable={false}
      className={`object-cover ${className}`}
      style={{
        backgroundColor: photo.color,
        objectPosition: `${(shot.x ?? 0.5) * 100}% ${(shot.y ?? 0.5) * 100}%`,
        ...style,
      }}
    />
  );
}
