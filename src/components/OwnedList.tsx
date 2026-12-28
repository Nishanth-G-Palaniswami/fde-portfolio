import { UI } from "../content/site";
import type { TitledText } from "../content/types";
import FoldList from "./FoldList";

type Props = {
  id: string;
  items: readonly TitledText[];
  /** How many show on a phone before "Show more". Wider screens show them all. */
  show: number;
  two?: boolean;
};

export default function OwnedList({ id, items, show, two }: Props) {
  return (
    <>
      <h3 className="sub">{UI.owned}</h3>
      <FoldList
        id={id}
        className={two ? "owned two" : "owned"}
        show={show}
        items={items.map(({ title, text }) => ({
          key: title,
          content: (
            <>
              <strong>{title}</strong>
              {text}
            </>
          ),
        }))}
      />
    </>
  );
}
