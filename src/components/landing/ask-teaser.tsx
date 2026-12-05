import type { CSSProperties } from "react";
import { Moon, Sparkles } from "lucide-react";
import { getCard } from "@/content/cards";
import { ask, landing } from "@/content/site";
import { AskScene } from "./ask/ask-scene";
import styles from "./ask/ask.module.css";

function TypingDots({ className }: { className: string }) {
  return (
    <div className={`flex items-center gap-1.5 rounded-[8px] bg-night-900 px-4 py-4 md:rounded-2xl md:rounded-bl-sm ${className}`}>
      {[0, 1, 2].map((dot) => (
        <span key={dot} className={`size-1.5 rounded-full bg-candy-400 ${styles.dot}`} style={{ "--dot-delay": `${dot * 140}ms` } as CSSProperties} />
      ))}
    </div>
  );
}

export function AskTeaser() {
  const copy = landing.ask;
  const words = Array.from(new Intl.Segmenter("th", { granularity: "word" }).segment(copy.title), ({ segment }) => segment);
  return (
    <section id="ask" aria-labelledby="ask-title" className="relative border-t border-night-700 bg-night-950 px-5 py-16 md:px-10 md:py-36">
      <AskScene
        title={copy.title}
        words={words}
        chat={
          <div aria-hidden="true" className="relative grid gap-4 rounded-[8px] border border-night-700 bg-night-800 p-4 md:gap-5 md:rounded-3xl md:p-8">
            <div className="relative justify-self-end">
              <div className={`rounded-[8px] border border-violet-300/20 bg-night-700 px-4 py-3 text-bone-50 md:rounded-2xl md:rounded-br-sm ${styles.question}`}>
                {ask.suggestions.love[1]}
              </div>
              <TypingDots className={`absolute right-0 top-0 md:hidden ${styles.questionDots}`} />
            </div>
            <div className="flex items-start gap-3 md:items-center">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-candy-400/30 bg-night-900 text-candy-200"><Moon className="size-5" /></span>
              <div className="relative">
                <TypingDots className={`max-md:absolute max-md:top-0 max-md:left-0 ${styles.replyDots}`} />
                <div className={`rounded-[8px] bg-night-900 px-4 py-3 text-sm leading-relaxed text-bone-50 md:hidden ${styles.reply}`}>
                  {ask.greeting(getCard("major-17").nameTh)}
                </div>
              </div>
            </div>
          </div>
        }
        eyebrow={<p className="mb-4 flex items-center gap-2 text-sm font-semibold text-violet-300"><Sparkles aria-hidden="true" className="size-4" />{copy.eyebrow}</p>}
      >
        <p className="mt-5 max-w-lg text-bone-300 md:text-lg">{copy.body}</p>
      </AskScene>
    </section>
  );
}
