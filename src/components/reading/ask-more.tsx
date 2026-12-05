"use client";

import { Phrase } from "@/components/shared/phrase";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { SendHorizontal } from "lucide-react";
import { ask, reading } from "@/content/site";
import type { DrawnCard, Topic } from "@/content/types";
import type { AskRequest, AskResponse } from "@/lib/ask/types";
import { ASK_MAX_CHARS } from "@/lib/config";
import { Answer } from "./ask/answer";
import { ChatBubble, WitchAvatar } from "./ask/chat-bubble";
import { focusRing } from "./reading-ui";

export interface AskMoreProps {
  question: string;
  topic: Topic;
  drawn: DrawnCard[];
  /** Misa's answer to the opening question, once it arrives (used by the share image). */
  onAnswer?: (answer: string) => void;
}

type ChatEntry = { question: string; result?: AskResponse };

async function askMisa(question: string, topic: Topic, drawn: DrawnCard[]): Promise<AskResponse> {
  const body: AskRequest = {
    question,
    topic,
    cards: drawn.map(({ card, reversed, position }) => ({ id: card.id, reversed, position })),
  };

  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return await response.json() as AskResponse;
  } catch {
    return { ok: false, error: "unknown" };
  }
}

export function AskMore({ question: initialQuestion, topic, drawn, onAnswer }: AskMoreProps) {
  const titleId = useId();
  const counterId = useId();
  const thread = useRef<HTMLDivElement>(null);
  const openingRequest = useRef<Promise<AskResponse> | null>(null);
  const sendingFollowUp = useRef(false);
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState<ChatEntry[]>([{ question: initialQuestion }]);

  const onAnswerRef = useRef(onAnswer);
  useEffect(() => {
    onAnswerRef.current = onAnswer;
  });

  useEffect(() => {
    // StrictMode replays the effect. Both setups subscribe to the same POST.
    const request = openingRequest.current ??= askMisa(initialQuestion, topic, drawn);
    let subscribed = true;
    void request.then((result) => {
      if (!subscribed) return;
      setHistory([{ question: initialQuestion, result }]);
      if (result.ok) onAnswerRef.current?.(result.answer);
    });
    return () => { subscribed = false; };
  }, [initialQuestion, topic, drawn]);

  const latestResult = history.at(-1)?.result;
  const busy = latestResult === undefined;
  const remaining = history.findLast(({ result }) => result?.remaining !== undefined)?.result?.remaining;
  const atLimit = remaining === 0 || (latestResult?.ok === false && latestResult.error === "daily_limit");
  const unavailable = latestResult?.ok === false && latestResult.error === "not_configured";

  useEffect(() => {
    const log = thread.current;
    if (log && history.length > 1) log.scrollTop = log.scrollHeight;
  }, [history]);

  async function send() {
    const trimmed = question.trim();
    if (sendingFollowUp.current || busy || unavailable || atLimit || !trimmed || trimmed.length > ASK_MAX_CHARS) return;

    sendingFollowUp.current = true;
    setHistory((previous) => [...previous, { question: trimmed }]);
    const result = await askMisa(trimmed, topic, drawn);
    setHistory((previous) => [...previous.slice(0, -1), { question: trimmed, result }]);
    if (result.ok) setQuestion("");
    sendingFollowUp.current = false;
  }

  const disabled = busy || unavailable || atLimit;
  const showCounter = question.length > ASK_MAX_CHARS * 0.8;
  const textareaSpacing = "px-4 py-2.5 leading-6";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send();
  }

  return (
    <section aria-labelledby={titleId} className="mx-auto w-full min-w-0 max-w-2xl space-y-2">
      <div className="flex flex-col overflow-hidden rounded-3xl border border-night-700 bg-night-900/80 backdrop-blur">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-night-700 p-3 sm:p-4">
          <div className="flex min-w-0 items-center gap-3">
            <WitchAvatar className="size-10" />
            <h2 id={titleId} className="font-display text-[clamp(1rem,4.5vw,1.25rem)] leading-snug text-bone-50 md:text-xl"><Phrase text={ask.title} /></h2>
          </div>
          {remaining !== undefined && (
            <p className="rounded-full bg-night-800 px-2.5 py-1 text-xs text-bone-300">
              {ask.remaining(remaining)}
            </p>
          )}
        </header>

        <div
          ref={thread}
          role="log"
          aria-live="polite"
          aria-labelledby={titleId}
          data-lenis-prevent
          className="min-h-64 space-y-3 px-3 py-4 sm:px-4 lg:max-h-[28rem] lg:overflow-y-auto"
        >
          <ChatBubble>{ask.greeting(drawn.map(({ card }) => card.nameTh).join(" · "))}</ChatBubble>
          {history.map((entry, index) => (
            <div key={index} className="space-y-3">
              <ChatBubble user>
                {index === 0 && (
                  <span className="mb-1 block text-xs font-semibold">{reading.steps.result.questionLabel}</span>
                )}
                {entry.question}
              </ChatBubble>
              {entry.result && (
                <ChatBubble>
                  {entry.result.ok ? <Answer text={entry.result.answer} /> : ask.errors[entry.result.error] ?? ask.errors.unknown}
                </ChatBubble>
              )}
            </div>
          ))}
          {busy && (
            <ChatBubble>
              <span aria-hidden="true" className="flex gap-1 py-2">
                {[0, 120, 240].map((delay) => (
                  <span
                    key={delay}
                    className="size-1.5 rounded-full bg-candy-400 motion-safe:animate-bounce"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </span>
              <span className="sr-only">{ask.loading}</span>
            </ChatBubble>
          )}
        </div>

        <form onSubmit={submit} className="border-t border-night-700 p-3">
          {history[0].result?.ok && (
            <p className="mb-2 px-1 text-sm leading-relaxed text-violet-300">{ask.followUp}</p>
          )}
          <div className="flex items-end gap-2">
            <div className="relative min-w-0 flex-1 rounded-full bg-night-800">
              <div aria-hidden="true" className={`invisible max-h-[7.25rem] overflow-hidden whitespace-pre-wrap wrap-anywhere ${textareaSpacing}`}>
                {question}{" "}
              </div>
              <textarea
                aria-label={ask.inputLabel}
                aria-describedby={showCounter ? counterId : undefined}
                className={`absolute inset-0 size-full resize-none rounded-full bg-transparent text-bone-50 wrap-anywhere placeholder:text-bone-300 disabled:opacity-60 ${textareaSpacing} ${focusRing}`}
                placeholder={atLimit ? ask.errors.daily_limit : ask.placeholder}
                rows={1}
                maxLength={ASK_MAX_CHARS}
                value={question}
                disabled={disabled}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return;
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }}
              />
            </div>
            <button
              type="submit"
              aria-label={ask.submit}
              disabled={disabled || !question.trim()}
              className={`grid size-11 shrink-0 place-items-center rounded-full bg-candy-400 text-night-950 disabled:opacity-50 ${focusRing}`}
            >
              <SendHorizontal aria-hidden="true" className="size-5" />
            </button>
          </div>
          {showCounter && (
            <p id={counterId} className="mt-1 pe-13 text-end text-xs tabular-nums text-bone-300">
              {question.length}/{ASK_MAX_CHARS}
            </p>
          )}
        </form>
      </div>
      <p className="px-2 text-xs leading-relaxed text-bone-300">{ask.disclaimer}</p>
    </section>
  );
}
