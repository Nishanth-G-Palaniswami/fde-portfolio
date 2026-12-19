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

/** The one row shared by Certificates and Education. */
export default function RecordRow({ image, title, meta, detail, link, reduce }: Props) {
  return (
    <div className="border-t border-line py-6 lg:grid lg:grid-cols-12 lg:gap-x-12 lg:py-8">
      <div className="flex gap-5 lg:contents">
        {image && (
          <div className="w-28 shrink-0 lg:col-span-3 lg:w-auto">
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
        <div className={`min-w-0 flex-1 lg:col-span-7 ${image ? "" : "lg:col-start-4"}`}>
          <p className="text-body font-medium text-text">{title}</p>
          {meta.length > 0 && (
            <p className="mt-1 flex flex-wrap gap-x-4 text-small text-text-2">
              {meta.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </p>
          )}
          {detail && <p className="mt-3 max-w-[70ch] text-small text-text-2">{detail}</p>}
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
