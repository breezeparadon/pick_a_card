import { Fragment } from "react";

/**
 * Thai has no spaces between words, and browsers break headings anywhere (e.g. "ดวงวันนี้ของ / คุณ").
 * <Phrase> keeps every phrase on one line and only allows a break at a space or at a `​` marker
 * written into the copy (`src/content/site.ts`). Use it for every heading / display line.
 * Plain inline spans, so it works inside gradient (`background-clip: text`) and motion wrappers.
 */
export function Phrase({ text }: { text: string }) {
  const parts = text.split(/(\s+|​)/);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <Fragment key={index}>{part}</Fragment>
        ) : part ? (
          <span key={index} className="whitespace-nowrap">
            {part}
          </span>
        ) : null,
      )}
    </>
  );
}
