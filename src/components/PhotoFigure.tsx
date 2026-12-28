import type { Photo } from "../content/types";

export default function PhotoFigure({ photo }: { photo: Photo }) {
  return (
    <figure className="shot">
      <img
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        loading="lazy"
      />
      <figcaption>
        {photo.title !== undefined && <strong>{photo.title}</strong>}
        {photo.caption}
      </figcaption>
    </figure>
  );
}
