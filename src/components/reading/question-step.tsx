import { motion } from "motion/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { ask, reading, topics } from "@/content/site";
import { TOPICS, type Topic } from "@/content/types";
import { ASK_MAX_CHARS } from "@/lib/config";
import { detectTopic } from "@/lib/tarot/detect-topic";
import { easeExpo, focusRing } from "./reading-ui";
import { revealMotion } from "./reveal-motion";
import { Seal } from "./question/seal";
import styles from "./question/letter.module.css";

const copy = reading.steps.question;
const dateFormat = new Intl.DateTimeFormat("th-TH", { dateStyle: "long", timeZone: "Asia/Bangkok" });

function subscribeToDate(onChange: () => void) {
  const timer = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(timer);
}

export type QuestionDraft = { question: string; topic: Topic; manualTopic: boolean };

export function QuestionStep({
  initialDraft, reduced, onNext,
}: {
  initialDraft: QuestionDraft;
  reduced: boolean;
  onNext: (draft: QuestionDraft) => void;
}) {
  const [draft, setDraft] = useState(initialDraft);
  const [sealing, setSealing] = useState(false);
  const date = useSyncExternalStore(subscribeToDate, () => dateFormat.format(new Date()), () => "");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const submitTimer = useRef<number | undefined>(undefined);
  const questionId = useId();
  const counterId = useId();
  const topicLabelId = useId();
  const showCounter = draft.question.length > ASK_MAX_CHARS * 0.8;

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      textarea.current?.focus({ preventScroll: true });
    }
    return () => window.clearTimeout(submitTimer.current);
  }, []);

  function selectTopic(topic: Topic) {
    setDraft((previous) => ({ ...previous, topic, manualTopic: true }));
  }

  function submitLetter() {
    if (!draft.question.trim() || submitTimer.current !== undefined) return;
    if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onNext(draft);
      return;
    }
    setSealing(true);
    submitTimer.current = window.setTimeout(() => onNext(draft), 700);
  }

  return (
    <form
      className="mx-auto mt-4 max-w-2xl space-y-5 text-start"
      onSubmit={(event) => {
        event.preventDefault();
        submitLetter();
      }}
    >
      <motion.p className="max-w-xl text-base leading-relaxed text-bone-300 md:text-lg" {...revealMotion(reduced)}>
        {copy.subtitle}
      </motion.p>
      <div className="relative">
        <motion.div
          className={`${styles.paper} relative rounded-[10px] border-4 border-double border-violet-300 p-4 text-night-800 shadow-lg shadow-night-950/70 focus-within:ring-2 focus-within:ring-violet-500 focus-within:ring-offset-2 focus-within:ring-offset-night-950 sm:p-7 motion-safe:transition-[rotate] motion-safe:duration-300 motion-safe:sm:-rotate-[0.6deg] motion-safe:focus-within:rotate-0`}
          initial={false}
          animate={sealing ? { scaleY: 0.35, rotateX: -18, transformPerspective: 800 } : undefined}
          transition={{ duration: 0.45, ease: easeExpo }}
        >
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className="font-display text-xl text-night-950 sm:text-2xl">{copy.salutation}</p>
            <span className="text-xs text-night-800/75">{date}</span>
          </div>
          <label className="sr-only" htmlFor={questionId}>{copy.label}</label>
          <div className={`relative wrap-anywhere ${styles.lines}`}>
            <div aria-hidden="true" className="invisible min-h-[6.3rem] max-h-[14.7rem] overflow-hidden whitespace-pre-wrap">
              {draft.question}{" "}
            </div>
            <textarea
              ref={textarea}
              id={questionId}
              aria-describedby={showCounter ? counterId : undefined}
              className="absolute inset-0 size-full resize-none bg-transparent leading-[inherit] wrap-anywhere text-night-950 caret-candy-400 outline-none placeholder:text-night-800/45"
              data-lenis-prevent
              rows={3}
              maxLength={ASK_MAX_CHARS}
              placeholder={copy.placeholder}
              value={draft.question}
              readOnly={sealing}
              onChange={(event) => {
                const question = event.target.value;
                setDraft((previous) => ({
                  ...previous,
                  question,
                  topic: previous.manualTopic ? previous.topic : detectTopic(question),
                }));
              }}
              onKeyDown={(event) => {
                if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return;
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }}
            />
          </div>
          <div className="mt-3 flex flex-wrap items-baseline justify-end gap-x-4 gap-y-1">
            {showCounter && (
              <p id={counterId} className="me-auto text-xs tabular-nums text-night-800/75">
                {draft.question.length}/{ASK_MAX_CHARS}
              </p>
            )}
            <p aria-hidden="true" className="text-end text-sm text-night-800/75 italic">{copy.signOff}</p>
          </div>
        </motion.div>
        {sealing && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
            <motion.div
              initial={{ opacity: 0, scale: 1.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                scale: { type: "spring", stiffness: 420, damping: 22, delay: 0.37 },
                opacity: { duration: 0.07, delay: 0.37 },
              }}
            >
              <Seal filled className="size-16 text-night-950 drop-shadow-md" />
            </motion.div>
          </div>
        )}
      </div>
      <p role="status" className="sr-only">{sealing ? copy.sealing : ""}</p>

      <div>
        <p id={topicLabelId} className="mb-2 text-sm text-bone-300">{copy.topicLabel}</p>
        <div role="radiogroup" aria-labelledby={topicLabelId} className="grid grid-cols-4 gap-1.5 sm:max-w-sm sm:gap-3">
          {TOPICS.map((topic, index) => {
            const checked = draft.topic === topic;
            return (
              <motion.label
                key={topic}
                className="relative min-w-0 cursor-pointer"
                {...revealMotion(reduced, index * 0.05)}
              >
                <input
                  type="radio"
                  name={topicLabelId}
                  value={topic}
                  checked={checked}
                  disabled={sealing}
                  onChange={() => selectTopic(topic)}
                  onClick={() => {
                    if (checked && !draft.manualTopic) selectTopic(topic);
                  }}
                  className="peer sr-only"
                />
                <span className="flex min-h-11 flex-col items-center gap-1 rounded-[8px] py-1 text-center text-xs text-violet-300 peer-checked:text-candy-200 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-500 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-night-950 sm:text-sm">
                  <Seal filled={checked} className={`size-11 ${checked ? "text-night-950" : "text-violet-300"}`} />
                  {topics[topic].label}
                </span>
              </motion.label>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-sm text-bone-300">{copy.examplesLabel}</p>
        <ul className="mt-1">
          {ask.suggestions[draft.topic].map((question, index) => (
            <motion.li key={question} {...revealMotion(reduced, index * 0.05)}>
              <button
                type="button"
                disabled={sealing}
                className={`inline-flex min-h-11 items-center gap-2 rounded-[8px] text-start text-sm text-violet-300 underline-offset-4 hover:underline focus-visible:underline ${focusRing}`}
                onClick={() => setDraft({ question, topic: draft.topic, manualTopic: true })}
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 14c3-3 6-6 9-9m-7 7c-1-5 4-10 10-10 0 5-3 8-7 8l-3 2Z" />
                </svg>
                {question}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <motion.div {...revealMotion(reduced)}>
        <button
          type="submit"
          disabled={!draft.question.trim() || sealing}
          className={`inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-[8px] bg-candy-400 px-4 py-2 text-center font-semibold text-night-950 enabled:hover:bg-candy-200 disabled:opacity-50 ${focusRing}`}
        >
          <Seal className="size-5 shrink-0" />
          {copy.next}
        </button>
      </motion.div>
    </form>
  );
}
