import { Fragment } from "react";

/** Splits a heading into words that slide up one after another (see .words in globals.css). */
export default function Words({ text, delay = 0 }: { text: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className="words" aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * 55}ms`, animationDelay: `${delay + i * 55}ms` }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
