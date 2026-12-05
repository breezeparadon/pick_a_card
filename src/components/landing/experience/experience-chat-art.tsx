"use client";

import { WitchAvatar } from "@/components/reading/ask/chat-bubble";
import { ask } from "@/content/site";

type ChatArtProps = { question: true; greeting?: never } | { question?: false; greeting: string };

export function ExperienceChatArt({ question, greeting }: ChatArtProps) {
  return (
    <div className="relative grid w-[94%] max-w-sm gap-3 rounded-[8px] md:w-[82%] md:gap-4 md:rounded-3xl border border-violet-300/25 bg-night-900/90 p-4 shadow-xl shadow-night-950/50 md:p-5">
      <div className="flex items-center gap-3 border-b border-night-700 pb-3">
        <WitchAvatar className="size-9" />
        <span className="text-sm font-semibold text-candy-200">{ask.witchName}</span>
      </div>
      {question ? (
        <>
          <p className="ml-auto rounded-2xl rounded-tr-md bg-candy-400 px-3 py-2 text-sm leading-relaxed text-night-950">
            {ask.suggestions.love[0]}
          </p>
          <div className="flex items-center justify-between gap-2 rounded-xl border border-night-700 bg-night-800 px-3 py-2">
            <span className="text-xs leading-relaxed text-bone-300">{ask.placeholder}</span>
            <svg viewBox="0 0 20 20" className="size-4 shrink-0 fill-none stroke-candy-200">
              <path d="M4 10h11m-5-5 5 5-5 5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </>
      ) : (
        <div className="grid justify-items-start gap-3">
          <p className="rounded-2xl rounded-tl-md bg-night-800 px-3 py-2 text-sm leading-relaxed text-bone-50">
            {greeting}
          </p>
          <div className="flex gap-1.5 rounded-full bg-night-800 px-3 py-2.5">
            <span className="size-1.5 rounded-full bg-candy-400/50" />
            <span className="size-1.5 rounded-full bg-candy-400/75" />
            <span className="size-1.5 rounded-full bg-candy-400" />
          </div>
        </div>
      )}
    </div>
  );
}
