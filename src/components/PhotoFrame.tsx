import { motion } from "motion/react";
import type { Photo } from "../content/types";
import { fadeInView } from "../motion";

type Props = { photo: Photo; reduce: boolean; aspectRatio?: string; className?: string };

export default function PhotoFrame({ photo, reduce, aspectRatio, className = "" }: Props) {
  return (
    <figure className={className}>
      <div
        className="overflow-hidden rounded-md bg-surface"
        style={{ aspectRatio: aspectRatio ?? `${photo.width} / ${photo.height}` }}
      >
        <motion.img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
          {...fadeInView(reduce)}
        />
      </div>
      <figcaption className="mt-3 text-small text-text-3">{photo.caption}</figcaption>
    </figure>
  );
}
