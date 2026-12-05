import { Moon, Sparkles } from "lucide-react";
import { ask, landing } from "@/content/site";
import { AskScene } from "./ask/ask-scene";
import styles from "./ask/ask.module.css";

export function AskTeaser() {
  const copy = landing.ask;
  const words = Array.from(new Intl.Segmenter("th", { granularity: "word" }).segment(copy.title), ({ segment }) => segment);
  return (
    <section id="ask" aria-labelledby="ask-title" className="relative border-t border-night-700 bg-night-950 px-5 py-24 md:px-10 md:py-36">
      <AskScene
        title={copy.title}
        words={words}
        chat={
          <div aria-hidden="true" className="relative grid gap-5 rounded-3xl border border-night-700 bg-night-800 p-5 md:p-8">
            <div className="justify-self-end rounded-2xl rounded-br-sm border border-violet-300/20 bg-night-700 px-4 py-3 text-bone-50">{ask.suggestions.love[1]}</div>
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-candy-400/30 bg-night-900 text-candy-200"><Moon className="size-5" /></span>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-night-900 px-4 py-4">
                {[0, 1, 2].map((dot) => <span key={dot} className={`size-1.5 rounded-full bg-candy-400 ${styles.dot}`} style={{ animationDelay: `${dot * 140}ms` }} />)}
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
