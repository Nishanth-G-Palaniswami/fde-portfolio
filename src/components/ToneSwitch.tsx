import { UI } from "../content/site";
import { useTone } from "../hooks/useTone";

export default function ToneSwitch() {
  const [tone, toggle] = useTone();
  const blue = tone === "blue";
  return (
    <button
      className="tone"
      type="button"
      role="switch"
      aria-checked={blue}
      aria-label={UI.tone}
      title={blue ? UI.toCream : UI.toBlue}
      onClick={toggle}
      data-glide
    />
  );
}
