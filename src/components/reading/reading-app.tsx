"use client";

import { Phrase } from "@/components/shared/phrase";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { useEffect, useReducer, useRef, type ReactNode } from "react";
import { reading, spreads } from "@/content/site";
import type { CardId, DrawnCard, SpreadKind } from "@/content/types";
import { cryptoRandom, drawFromDeck, shuffleDeck } from "@/lib/tarot/draw";
import { ChoiceStep } from "./choice-step";
import { PickStep } from "./pick-step";
import { QuestionStep, type QuestionDraft } from "./question-step";
import { RevealStep } from "./reveal-step";
import { ResultStep } from "./result-step";
import { ShuffleStep } from "./shuffle-step";
import { easeExpo, secondaryButton } from "./reading-ui";
import { revealMotion, revealStart, revealEnd } from "./reveal-motion";

type Setup = QuestionDraft & { spread: SpreadKind; deck: CardId[] };
type Completed = Setup & { picked: number[]; drawn: DrawnCard[]; flipped: boolean[] };

type State =
  | ({ step: "question"; returning?: boolean } & QuestionDraft)
  | ({ step: "spread" } & QuestionDraft)
  | ({ step: "shuffle" } & Setup)
  | ({ step: "pick"; picked: number[]; drawn: DrawnCard[] } & Setup)
  | ({ step: "reveal" | "result" } & Completed);

type Action =
  | { type: "question"; draft: QuestionDraft }
  | { type: "spread"; spread: SpreadKind; deck: CardId[]; skip: boolean }
  | { type: "shuffled" }
  | { type: "pick"; index: number; drawn: DrawnCard[] }
  | { type: "reveal" }
  | { type: "flip"; index: number }
  | { type: "result" }
  | { type: "back" }
  | { type: "restart" };

const emptyDraft: QuestionDraft = { question: "", topic: "general", manualTopic: false };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "question":
      return state.step === "question" ? { ...action.draft, step: "spread" } : state;
    case "spread": {
      if (state.step !== "spread") return state;
      const { question, topic, manualTopic } = state;
      const setup = { question, topic, manualTopic, spread: action.spread, deck: action.deck };
      return action.skip
        ? { ...setup, step: "pick", picked: [], drawn: [] }
        : { ...setup, step: "shuffle" };
    }
    case "shuffled":
      return state.step === "shuffle" ? { ...state, step: "pick", picked: [], drawn: [] } : state;
    case "pick":
      if (state.step !== "pick" || state.drawn.length || state.picked.includes(action.index)) return state;
      return { ...state, picked: [...state.picked, action.index], drawn: action.drawn };
    case "reveal":
      if (state.step !== "pick" || !state.drawn.length) return state;
      return { ...state, step: "reveal", flipped: state.drawn.map(() => false) };
    case "flip":
      if (state.step !== "reveal") return state;
      return { ...state, flipped: state.flipped.map((value, index) => value || index === action.index) };
    case "result":
      return state.step === "reveal" && state.flipped.every(Boolean) ? { ...state, step: "result" } : state;
    case "restart":
      return { ...emptyDraft, step: "question", returning: true };
    case "back": {
      const { question, topic, manualTopic } = state;
      return { question, topic, manualTopic, step: "question", returning: true };
    }
  }
}

const spreadOptions = ["one", "three"] as const;

function StepFrame({
  title, question, children, moveFocus, reduced, step, onBack,
}: {
  title: string;
  question?: string;
  children: ReactNode;
  moveFocus: boolean;
  reduced: boolean;
  step: State["step"];
  onBack?: () => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const isPresent = useIsPresent();
  const enters = !reduced && (step !== "question" || moveFocus);
  const containsCards = step !== "question" && step !== "spread";

  useEffect(() => {
    if (!moveFocus) return;
    window.scrollTo({ top: 0 });
    if (heading.current?.parentElement?.contains(document.activeElement)) return;
    heading.current?.focus({ preventScroll: true });
  }, [moveFocus]);

  return (
    <motion.div
      inert={!isPresent}
      initial={enters ? (containsCards ? { opacity: 0, y: 24 } : revealStart(24)) : false}
      animate={containsCards ? { opacity: 1, y: 0 } : revealEnd}
      exit={reduced ? undefined : { opacity: 0, y: -16, ...(containsCards ? {} : { filter: "blur(4px)" }) }}
      transition={{ duration: reduced ? 0 : 0.45, ease: easeExpo }}
    >
      <motion.h1 ref={heading} tabIndex={-1} className={step === "question"
        ? "mx-auto max-w-2xl text-start font-display text-[clamp(2rem,8vw,3rem)] leading-tight text-bone-50 outline-none md:text-5xl"
        : "outline-none font-display text-[clamp(2rem,8vw,3rem)] leading-tight text-candy-gradient md:text-7xl"}
        {...(containsCards ? revealMotion(reduced) : {})}
      >
        <Phrase text={title} />
      </motion.h1>
      {question && (
        <motion.p className="mx-auto mt-3 line-clamp-2 max-w-xl whitespace-pre-line wrap-anywhere text-sm leading-relaxed text-bone-300" {...(containsCards ? revealMotion(reduced) : {})}>
          {question}
        </motion.p>
      )}
      {children}
      {onBack && <motion.button type="button" className={`mt-8 ${secondaryButton}`} onClick={onBack} {...(containsCards ? revealMotion(reduced) : {})}>{reading.back}</motion.button>}
    </motion.div>
  );
}

export function ReadingApp() {
  const [state, dispatch] = useReducer(reducer, { ...emptyDraft, step: "question" });
  const reduced = !!useReducedMotion();

  useEffect(() => {
    if (state.step !== "pick" || !state.drawn.length) return;
    const timer = window.setTimeout(() => dispatch({ type: "reveal" }), reduced ? 0 : 480);
    return () => window.clearTimeout(timer);
  }, [state, reduced]);

  function startShuffle(spread: SpreadKind) {
    dispatch({
      type: "spread", spread, deck: shuffleDeck(cryptoRandom),
      skip: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  }

  function back() {
    dispatch({ type: "back" });
  }

  let stepContent: ReactNode;
  switch (state.step) {
    case "question":
      stepContent = (
        <QuestionStep
          initialDraft={state} reduced={reduced}
          onNext={(draft) => dispatch({ type: "question", draft })}
        />
      );
      break;
    case "spread":
      stepContent = (
        <ChoiceStep
          options={spreadOptions} copy={spreads} subtitle={reading.steps.spread.subtitle} reduced={reduced}
          onChoose={startShuffle}
        />
      );
      break;
    case "shuffle":
      stepContent = <ShuffleStep reduced={reduced} onDone={() => dispatch({ type: "shuffled" })} />;
      break;
    case "pick":
      stepContent = (
        <PickStep
          deck={state.deck} spread={state.spread} picked={state.picked} reduced={reduced}
          onPick={(index) => {
            const picked = [...state.picked, index];
            const drawn = picked.length === spreads[state.spread].count
              ? drawFromDeck(state.deck, picked, state.spread, cryptoRandom)
              : [];
            dispatch({ type: "pick", index, drawn });
          }}
        />
      );
      break;
    case "reveal":
      stepContent = (
        <RevealStep
          drawn={state.drawn} flipped={state.flipped} reduced={reduced}
          onFlip={(index) => dispatch({ type: "flip", index })}
          onNext={() => dispatch({ type: "result" })}
        />
      );
      break;
    case "result":
      stepContent = (
        <ResultStep
          question={state.question.trim()} topic={state.topic} drawn={state.drawn} reduced={reduced}
          onRestart={() => dispatch({ type: "restart" })}
        />
      );
      break;
  }

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-16 text-center sm:px-6">
      <AnimatePresence mode="wait">
        <StepFrame
          key={state.step} step={state.step} title={reading.steps[state.step].title}
          question={state.step !== "question" && state.step !== "result" ? state.question.trim() : undefined}
          moveFocus={state.step !== "question" || !!state.returning} reduced={reduced}
          onBack={state.step === "question" ? undefined : back}
        >
          {stepContent}
        </StepFrame>
      </AnimatePresence>
    </section>
  );
}
