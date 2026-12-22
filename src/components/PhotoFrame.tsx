import { motion } from "motion/react";
import type { Photo } from "../content/types";
import { fadeInView } from "../motion";
import EnlargeButton from "./ImageViewer";

type Props = { photo: Photo; reduce: boolean; aspectRatio?: string; className?: string };

export default function PhotoFrame({ photo, reduce, aspectRatio, className = "" }: Props) {
  return (
    <figure className={className}>
      <EnlargeButton
        name={photo.caption}
        full={{ src: photo.src, width: photo.width, height: photo.height, alt: photo.alt }}
        reduce={reduce}
        badge="large"
      >
        <span
          className="block overflow-hidden rounded-md bg-surface"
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
        </span>
      </EnlargeButton>
      <figcaption className="mt-3 text-small text-text-3">{photo.caption}</figcaption>
    </figure>
  );
}
