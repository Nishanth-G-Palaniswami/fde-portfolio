import { CERTIFICATES } from "../content/certificates";
import { UI } from "../content/site";
import { formatMonth } from "../lib/formatMonth";
import FoldList from "./FoldList";
import OutLink from "./OutLink";

/** One full row on a wide screen, two on a tablet, three on a phone. */
const SHOWN = 6;

const NEWEST_FIRST = [...CERTIFICATES].sort((a, b) => b.date.localeCompare(a.date));

export default function Certificates() {
  return (
    <>
      <h3 className="sub" id="certificates">
        {UI.certificates}
      </h3>
      <FoldList
        id="certificate-list"
        className="certs"
        show={SHOWN}
        items={NEWEST_FIRST.map(({ id, title, issuer, date, verifyHref, image }) => ({
          key: id,
          content: (
            <OutLink href={verifyHref}>
              <img
                src={image.src}
                width={image.width}
                height={image.height}
                alt=""
                loading="lazy"
              />
              <strong>{title}</strong>
              <span>
                {issuer}
                <br />
                {formatMonth(date)}
              </span>
              <span className="sr">{UI.verify}</span>
            </OutLink>
          ),
        }))}
      />
    </>
  );
}
