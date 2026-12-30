import { useState } from "react";

const SRC = "https://maxwellrbenton.github.io/gnome-components/gnome-components.es.js";

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "gc-gnome": React.HTMLAttributes<HTMLElement> & { gnome?: string; facing?: string };
    }
  }
}

/** The secret gnomes. Their script only loads once someone goes looking. */
export default function Gnomes() {
  const [state, setState] = useState<"hidden" | "loading" | "here" | "away">("hidden");

  function summon() {
    setState("loading");
    const script = document.createElement("script");
    script.type = "module";
    script.src = SRC;
    script.onload = () => setState("here");
    script.onerror = () => setState("away");
    document.head.append(script);
  }

  if (state === "here")
    return (
      <div className="flex gap-4">
        <gc-gnome />
        <gc-gnome facing="left" gnome="1" />
      </div>
    );
  if (state === "away") return <p className="text-quiet">The gnomes are out right now.</p>;
  return (
    <button
      type="button"
      onClick={summon}
      disabled={state === "loading"}
      className="py-2 text-quiet hover:text-ink"
    >
      Activate gnomes
    </button>
  );
}
