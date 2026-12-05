import { LayoutGroup, motion } from "motion/react";
import { memo, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { CardBack } from "@/components/tarot/card-back";
import { positions, reading } from "@/content/site";
import type { CardId, SpreadKind } from "@/content/types";
import { cardSpring, focusRing, spreadPositions, subtitleClass } from "./reading-ui";
import { revealMotion } from "./reveal-motion";

const BackArt = memo(CardBack);

const DeckCard = memo(function DeckCard({
  id, index, picked, active, reduced,
}: {
  id: CardId;
  index: number;
  picked: boolean;
  active: boolean;
  reduced: boolean;
}) {
  const arc = (index % 39 - 19) / 19;
  return (
    <div
      className="relative w-20 flex-none snap-start lg:top-(--fan-drop) lg:w-auto"
      style={{ "--fan-drop": `${Math.abs(arc) * 14}px` } as CSSProperties}
    >
      {picked ? (
        <div
          aria-hidden="true"
          className="h-[calc(5rem*820/480)] w-12 rounded-l-2xl border-l border-dashed border-violet-300/40 bg-night-950 lg:h-[calc(4rem*820/480)] lg:w-full"
        />
      ) : (
        <button
          type="button"
          data-deck-index={index}
          aria-label={reading.steps.pick.cardLabel(index + 1)}
          tabIndex={active ? 0 : -1}
          className={`relative block aspect-[480/820] w-20 rounded-[8px] hover:z-10 hover:shadow-[0_0_40px] hover:shadow-candy-400/50 focus-visible:z-10 focus-visible:shadow-[0_0_40px] focus-visible:shadow-candy-400/50 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-expo motion-safe:hover:-translate-y-6 motion-safe:focus-visible:-translate-y-6 lg:w-16 lg:origin-[50%_370%] lg:[rotate:var(--fan-angle)] ${focusRing}`}
          style={{ "--fan-angle": `${arc * 5}deg` } as CSSProperties}
        >
          <motion.span className="block size-full" layoutId={reduced ? undefined : id} transition={cardSpring}>
            <BackArt />
          </motion.span>
        </button>
      )}
    </div>
  );
});

export function PickStep({
  deck, spread, picked, reduced, onPick,
}: {
  deck: CardId[];
  spread: SpreadKind;
  picked: number[];
  reduced: boolean;
  onPick: (index: number) => void;
}) {
  const group = useId();
  const headingId = useId();
  const progress = useRef<HTMLParagraphElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const slots = spreadPositions[spread];
  const complete = picked.length === slots.length;
  const available = deck.map((_, index) => index).filter((index) => !picked.includes(index));

  function focusCard(index: number) {
    const card = track.current?.querySelector<HTMLButtonElement>(`[data-deck-index="${index}"]`);
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    const element = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-deck-index]");
    if (!element || complete) return;
    const current = available.indexOf(Number(element.dataset.deckIndex));
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = Math.max(0, current - 1);
        break;
      case "ArrowRight":
        next = Math.min(available.length - 1, current + 1);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = available.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    focusCard(available[next]);
  }

  return (
    <LayoutGroup id={group}>
      <div className="mt-4 flex justify-center gap-3 sm:gap-6">
        {slots.map((position, index) => {
          const deckIndex = picked[index];
          return (
            <div key={position} className="grid w-24 max-w-[30%] justify-items-center gap-2">
              <span className="text-sm text-violet-300">{positions[position].label}</span>
              <div className="aspect-[480/820] w-14 rounded-[8px] border border-dashed border-violet-300/40 sm:w-16">
                {deckIndex !== undefined && (
                  <motion.div
                    aria-hidden="true"
                    className="relative z-20 size-full rounded-[8px] shadow-[0_0_40px] shadow-candy-400/50"
                    layoutId={reduced ? undefined : deck[deckIndex]} transition={cardSpring}
                  >
                    <BackArt />
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <motion.p id={headingId} className={subtitleClass} {...revealMotion(reduced)}>
        {spread === "one" ? reading.steps.pick.subtitleOne : reading.steps.pick.subtitleThree}
      </motion.p>
      <p className="mt-2 text-sm text-bone-300 lg:hidden">{reading.steps.pick.scrollHint}</p>
      <p ref={progress} aria-live="polite" aria-atomic="true" tabIndex={-1} className="mt-2 text-sm text-candy-200">
        {reading.steps.pick.picked(picked.length, slots.length)}
      </p>
      <motion.div
        layoutScroll
        ref={track}
        data-lenis-prevent
        role="group"
        aria-labelledby={headingId}
        className="relative mt-2 min-w-0 snap-x snap-proximity overflow-x-auto lg:overflow-visible"
        onKeyDown={moveFocus}
        onFocus={(event) => {
          const card = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-deck-index]");
          if (card) setActive(Number(card.dataset.deckIndex));
        }}
        onClick={(event) => {
          const card = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-deck-index]");
          if (!card || complete) return;
          const index = Number(card.dataset.deckIndex);
          const next = available.find((candidate) => candidate > index) ?? available[available.length - 2];
          if (picked.length + 1 === slots.length) {
            progress.current?.focus({ preventScroll: true });
          } else if (document.activeElement === card) {
            focusCard(next);
          } else {
            setActive(next);
          }
          onPick(index);
        }}
      >
        <div className="flex w-max px-4 pt-9 pb-3 max-lg:[&>*+*]:-ml-8 lg:grid lg:w-auto lg:grid-cols-[repeat(39,minmax(0,1fr))] lg:gap-y-8 lg:pr-24 lg:pb-7 lg:pl-8">
          {deck.map((id, index) => (
            <DeckCard key={id} id={id} index={index} picked={picked.includes(index)} active={!complete && active === index} reduced={reduced} />
          ))}
        </div>
      </motion.div>
    </LayoutGroup>
  );
}
