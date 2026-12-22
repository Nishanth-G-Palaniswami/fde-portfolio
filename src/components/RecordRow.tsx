import { motion } from "motion/react";
import { fadeInView } from "../motion";
import EnlargeButton from "./ImageViewer";
import OutLink from "./OutLink";

type Props = {
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    full?: { src: string; width: number; height: number };
  };
  title: string;
  /** Who stands behind the row: a certificate's issuer. Body size, main text colour, directly under the title. */
  byline?: string;
  meta: readonly string[];
  /** The row's distinction (a GPA, a published paper). Body size, main text colour. */
  highlight?: string;
  /** Shown small on the line after the highlight. */
  detail?: string;
  link?: { href: string; label: string; name: string };
  /** What a certificate's course covers. Body size, second text colour, after the meta line. */
  description?: string;
  reduce: boolean;
};

/**
 * The one row shared by Certificates and Education. From lg the left column (1 to 4)
 * holds the image, or the meta lines when there is no image; text starts at column 6.
 * A row with a description shows it under the meta line from lg and across the row's full
 * width below lg.
 */
export default function RecordRow({
  image,
  title,
  byline,
  meta,
  highlight,
  detail,
  link,
  description,
  reduce,
}: Props) {
  return (
    <div
      className={`border-t border-line py-6 lg:grid lg:grid-cols-12 lg:gap-x-12 lg:py-8 ${description ? "lg:grid-rows-[auto_1fr]" : ""}`}
    >
      <div className="flex gap-5 lg:contents">
        {image && (
          <div
            className={`w-28 shrink-0 lg:col-span-4 lg:w-auto ${description ? "lg:row-span-2" : ""}`}
          >
            <EnlargeButton
              name={title}
              full={{
                src: (image.full ?? image).src,
                width: (image.full ?? image).width,
                height: (image.full ?? image).height,
                alt: image.alt,
              }}
              reduce={reduce}
              badge="small"
              className="lg:w-[min(100%,200px)]"
            >
              <span
                className="block overflow-hidden rounded-[4px] bg-surface"
                style={{ aspectRatio: `${image.width} / ${image.height}` }}
              >
                <motion.img
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                  {...fadeInView(reduce)}
                />
              </span>
            </EnlargeButton>
          </div>
        )}
        {!image && meta.length > 0 && (
          <div className="hidden text-small text-text-2 lg:col-span-4 lg:block">
            {meta.map((m) => (
              <p key={m}>{m}</p>
            ))}
          </div>
        )}
        <div className="min-w-0 flex-1 lg:col-span-5 lg:col-start-6">
          <p data-part="title" className="text-body font-medium text-text">
            {title}
          </p>
          {byline && (
            <p data-part="byline" className="text-body text-text">
              {byline}
            </p>
          )}
          {meta.length > 0 && (
            <p
              data-part="meta"
              className={`mt-1 flex flex-wrap gap-x-4 text-small text-text-2 ${image ? "" : "lg:hidden"}`}
            >
              {meta.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </p>
          )}
          {highlight && (
            <p data-part="highlight" className="mt-2 max-w-[48ch] text-body text-text">
              {highlight}
            </p>
          )}
          {detail && (
            <p data-part="detail" className="mt-2 max-w-[48ch] text-small text-text-2">
              {detail}
            </p>
          )}
          {link && !description && (
            <div className="mt-2 lg:hidden">
              <OutLink href={link.href} label={link.label} name={link.name} />
            </div>
          )}
        </div>
      </div>
      {description && (
        <p
          data-part="description"
          className="mt-3 max-w-[48ch] text-body text-text-2 lg:col-span-7 lg:col-start-6 lg:row-start-2 lg:mt-2"
        >
          {description}
        </p>
      )}
      {link && description && (
        <div className="mt-2 lg:hidden">
          <OutLink href={link.href} label={link.label} name={link.name} />
        </div>
      )}
      {link && (
        <div
          className={`hidden lg:col-span-2 lg:flex lg:items-start lg:justify-end ${description ? "lg:col-start-11 lg:row-start-1" : ""}`}
        >
          <OutLink href={link.href} label={link.label} name={link.name} />
        </div>
      )}
    </div>
  );
}
