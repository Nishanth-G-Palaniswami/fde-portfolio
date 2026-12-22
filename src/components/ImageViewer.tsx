import { useEffect, useRef, useState, type ReactNode } from "react";
import { Maximize2, X } from "lucide-react";
import { motion } from "motion/react";
import { UI } from "../content/site";
import { DURATION, EASE_OUT } from "../motion";
import { pauseSmoothScroll, resumeSmoothScroll } from "../smoothScroll";

// An image that opens bigger. The trigger says so without words: an expand badge that is
// always on screen (touch has no hover), and on hover or focus the image zooms a touch.
// The viewer is a native <dialog> (top layer, inert page, Esc and focus handling come with it).
// Ported from nishanth-portfolio at 1b12202 (src/PhotoViewer.jsx), without the post card.

type FullImage = { src: string; width: number; height: number; alt: string };

type ViewerProps = {
  name: string;
  full: FullImage;
  reduce: boolean;
  onClose: () => void;
};

export function ImageViewer({ name, full, reduce, onClose }: ViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [closing, setClosing] = useState(false);
  // The parent re-renders while the dialog is open; keep the latest onClose without
  // re-running the open effect, which would call showModal() twice.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Open as a modal, lock the page scroll without letting the layout jump, and land focus
  // on Close. The scrollbar's width becomes padding on html, and --scroll-lock tells the
  // fixed header (Nav) to keep the same space. Wheel smoothing is paused as well, so a glide
  // still in flight stops where it is. Every way out (button, backdrop, Esc) ends in the
  // dialog's `close`.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) throw new Error("ImageViewer: the dialog element is missing");
    const root = document.documentElement;
    const gutter = window.innerWidth - root.clientWidth;
    const prev = { overflow: root.style.overflow, paddingRight: root.style.paddingRight };
    const unlock = () => {
      root.style.overflow = prev.overflow;
      root.style.paddingRight = prev.paddingRight;
      root.style.removeProperty("--scroll-lock");
      resumeSmoothScroll();
    };
    root.style.overflow = "hidden";
    if (gutter > 0) {
      root.style.paddingRight = `${gutter}px`;
      root.style.setProperty("--scroll-lock", `${gutter}px`);
    }
    pauseSmoothScroll();
    dialog.showModal();
    closeRef.current?.focus();
    const onCloseEvent = () => {
      unlock();
      onCloseRef.current();
    };
    dialog.addEventListener("close", onCloseEvent);
    return () => {
      dialog.removeEventListener("close", onCloseEvent);
      unlock();
    };
  }, []);

  const requestClose = () => {
    if (reduce) dialogRef.current?.close();
    else setClosing(true);
  };

  const fade = reduce ? { duration: 0 } : { duration: DURATION.fast, ease: EASE_OUT };

  return (
    <dialog
      ref={dialogRef}
      aria-label={name}
      // The open dialog scrolls natively; otherwise Lenis would scroll the page behind it
      // (html overflow:hidden does not stop programmatic scrolling). The pause above does not
      // make this redundant: a paused Lenis cancels the touch moves it handles, and this
      // attribute keeps it out of the view, so two fingers can still zoom the image on a phone.
      data-lenis-prevent
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-text backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-bg/90"
        initial={{ opacity: 0 }}
        animate={{ opacity: closing ? 0 : 1 }}
        transition={fade}
      />
      {/* The empty area around the image is the backdrop: a click there closes. */}
      <div
        className="absolute inset-0 flex items-center justify-center p-4 md:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) requestClose();
        }}
      >
        <motion.figure
          className="flex max-h-full flex-col items-center"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={closing ? { opacity: 0, scale: 0.98 } : { opacity: 1, scale: 1 }}
          transition={fade}
          onAnimationComplete={() => {
            if (closing) dialogRef.current?.close();
          }}
        >
          <img
            src={full.src}
            width={full.width}
            height={full.height}
            alt={full.alt}
            className="h-auto max-h-[calc(100dvh-7rem)] w-auto max-w-full rounded-md object-contain"
          />
          <figcaption className="mt-3 text-center text-small text-text-2">{name}</figcaption>
        </motion.figure>
      </div>
      <button
        ref={closeRef}
        type="button"
        onClick={requestClose}
        aria-label={UI.close}
        className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full bg-bg/80 text-text hover:bg-surface focus-visible:rounded-full! md:right-5 md:top-5"
      >
        <X className="size-5" aria-hidden="true" />
      </button>
    </dialog>
  );
}

type ButtonProps = {
  /** What the image is called: a photo's caption, a certificate's title. */
  name: string;
  /** What the viewer shows. */
  full: FullImage;
  reduce: boolean;
  badge: "small" | "large";
  className?: string;
  children: ReactNode;
};

// The trigger. It wraps the existing frame and must not change that frame's layout. What it
// wraps has to be phrasing content (a span set to block), since a button may not hold a div.
export default function EnlargeButton({
  name,
  full,
  reduce,
  badge,
  className = "",
  children,
}: ButtonProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const large = badge === "large";

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={`${UI.enlarge}: ${name}`}
        onClick={() => setOpen(true)}
        className={`relative block w-full cursor-zoom-in p-0 text-left motion-safe:[&_img]:transition-transform motion-safe:[&_img]:duration-250 motion-safe:[&_img]:ease-out motion-safe:hover:[&_img]:scale-[1.04] motion-safe:focus-visible:[&_img]:scale-[1.04] ${className}`}
      >
        {children}
        <span
          aria-hidden="true"
          className={`absolute flex items-center justify-center rounded-full bg-bg/80 text-text ${
            large ? "bottom-2.5 right-2.5 size-8" : "bottom-1.5 right-1.5 size-6"
          }`}
        >
          <Maximize2 className={large ? "size-3.5" : "size-3"} />
        </span>
      </button>
      {open && (
        <ImageViewer
          name={name}
          full={full}
          reduce={reduce}
          onClose={() => {
            setOpen(false);
            buttonRef.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </>
  );
}
