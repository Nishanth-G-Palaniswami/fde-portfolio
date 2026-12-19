import { UI } from "../content/site";

type Props = { stack: string; className?: string };

export default function StackRow({ stack, className = "" }: Props) {
  return (
    <div className={`flex max-w-[72ch] gap-4 border-t border-line pt-4 text-small ${className}`}>
      <span className="shrink-0 text-text-3">{UI.stack}</span>
      <p className="text-text-2">{stack}</p>
    </div>
  );
}
