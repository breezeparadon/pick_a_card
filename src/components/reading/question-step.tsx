import { motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { ask, reading, topics } from "@/content/site";
import { TOPICS, type Topic } from "@/content/types";
import { ASK_MAX_CHARS } from "@/lib/config";
import { detectTopic } from "@/lib/tarot/detect-topic";
import { easeExpo, focusRing, primaryButton, subtitleClass } from "./reading-ui";

const copy = reading.steps.question;
const textSpacing = "px-4 py-3 leading-7";

export type QuestionDraft = { question: string; topic: Topic; manualTopic: boolean };

export function QuestionStep({
  initialDraft, reduced, onNext,
}: {
  initialDraft: QuestionDraft;
  reduced: boolean;
  onNext: (draft: QuestionDraft) => void;
}) {
  const [draft, setDraft] = useState(initialDraft);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const questionId = useId();
  const counterId = useId();
  const topicLabelId = useId();
  const showCounter = draft.question.length > ASK_MAX_CHARS * 0.8;

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      textarea.current?.focus({ preventScroll: true });
    }
  }, []);

  function selectTopic(topic: Topic) {
    setDraft((previous) => ({ ...previous, topic, manualTopic: true }));
  }

  function chipMotion(index: number) {
    return {
      initial: reduced ? false as const : { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: reduced ? 0 : 0.3, delay: reduced ? 0 : index * 0.05, ease: easeExpo },
    };
  }

  return (
    <>
      <p className={subtitleClass}>{copy.subtitle}</p>
      <form
        className="mx-auto mt-6 max-w-xl space-y-5 text-start"
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.question.trim()) onNext(draft);
        }}
      >
        <label className="sr-only" htmlFor={questionId}>{copy.label}</label>
        <div className="relative rounded-3xl border border-night-700 bg-night-800/80 backdrop-blur focus-within:ring-2 focus-within:ring-violet-500 focus-within:ring-offset-2 focus-within:ring-offset-night-950">
          <div aria-hidden="true" className={`invisible min-h-20 max-h-[10.25rem] overflow-hidden whitespace-pre-wrap wrap-anywhere ${textSpacing}`}>
            {draft.question}{" "}
          </div>
          <textarea
            ref={textarea}
            id={questionId}
            aria-describedby={showCounter ? counterId : undefined}
            className={`absolute inset-0 size-full resize-none rounded-3xl bg-transparent wrap-anywhere text-bone-50 outline-none placeholder:text-bone-300 ${textSpacing}`}
            data-lenis-prevent
            rows={2}
            maxLength={ASK_MAX_CHARS}
            placeholder={copy.placeholder}
            value={draft.question}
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
        {showCounter && (
          <p id={counterId} className="-mt-3 text-end text-xs tabular-nums text-bone-300">
            {draft.question.length}/{ASK_MAX_CHARS}
          </p>
        )}

        <div>
          <p id={topicLabelId} className="mb-2 text-sm text-bone-300">{copy.topicLabel}</p>
          <div role="radiogroup" aria-labelledby={topicLabelId} className="flex flex-wrap gap-2">
            {TOPICS.map((topic, index) => (
              <motion.label
                key={topic}
                className="relative inline-flex cursor-pointer motion-reduce:transform-none! motion-reduce:opacity-100!"
                {...chipMotion(index)}
              >
                <input
                  type="radio"
                  name={topicLabelId}
                  value={topic}
                  checked={draft.topic === topic}
                  onChange={() => selectTopic(topic)}
                  onClick={() => {
                    if (draft.topic === topic && !draft.manualTopic) selectTopic(topic);
                  }}
                  className="peer sr-only"
                />
                <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-night-700 bg-night-800/80 px-3 py-2 text-sm text-violet-300 hover:bg-night-700 peer-checked:border-candy-400 peer-checked:text-candy-200 peer-focus-visible:ring-2 peer-focus-visible:ring-violet-500 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-night-950">
                  <span aria-hidden="true">{topics[topic].emoji}</span>
                  {topics[topic].label}
                </span>
              </motion.label>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm text-bone-300">{copy.examplesLabel}</p>
          <div className="flex flex-wrap gap-2">
            {ask.suggestions[draft.topic].map((question, index) => (
              <motion.button
                key={question}
                type="button"
                className={`min-h-11 max-w-full rounded-full border border-violet-300/40 px-3 py-2 text-start text-sm text-violet-300 hover:bg-night-700 motion-reduce:transform-none! motion-reduce:opacity-100! ${focusRing}`}
                {...chipMotion(index)}
                onClick={() => setDraft({ question, topic: draft.topic, manualTopic: true })}
              >
                {question}
              </motion.button>
            ))}
          </div>
        </div>

        <button type="submit" disabled={!draft.question.trim()} className={`w-full disabled:opacity-50 ${primaryButton}`}>
          {copy.next}
        </button>
      </form>
    </>
  );
}
