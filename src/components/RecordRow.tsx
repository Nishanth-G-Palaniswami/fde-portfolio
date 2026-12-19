import { motion } from "motion/react";
import { fadeInView } from "../motion";
import OutLink from "./OutLink";

type Props = {
  image?: { src: string; width: number; height: number; alt: string };
  title: string;
  meta: readonly string[];
  detail?: string;
  link?: { href: string; label: string; name: string };
  reduce: boolean;
};

/**
 * The one row shared by Certificates and Education. From lg the left column (1 to 4)
 * holds the image, or the meta lines when there is no image; text starts at column 6.
 */
export default function RecordRow({ image, title, meta, detail, link, reduce }: Props) {
  return (
    <div className="border-t border-line py-6 lg:grid lg:grid-cols-12 lg:gap-x-12 lg:py-8">
      <div className="flex gap-5 lg:contents">
        {image && (
          <div className="w-28 shrink-0 lg:col-span-4 lg:w-auto">
            <div
              className="overflow-hidden rounded-[4px] bg-surface lg:w-[min(100%,200px)]"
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
            </div>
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
          <p className="text-body font-medium text-text">{title}</p>
          {meta.length > 0 && (
            <p className={`mt-1 flex flex-wrap gap-x-4 text-small text-text-2 ${image ? "" : "lg:hidden"}`}>
              {meta.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </p>
          )}
          {detail && <p className="mt-3 max-w-[48ch] text-small text-text-2">{detail}</p>}
          {link && (
            <div className="mt-2 lg:hidden">
              <OutLink href={link.href} label={link.label} name={link.name} />
            </div>
          )}
        </div>
      </div>
      {link && (
        <div className="hidden lg:col-span-2 lg:flex lg:items-start lg:justify-end">
          <OutLink href={link.href} label={link.label} name={link.name} />
        </div>
      )}
    </div>
  );
}
