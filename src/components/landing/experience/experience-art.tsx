import Image from "next/image";
import { CardBack } from "@/components/tarot/card-back";
import { getCard } from "@/content/cards";
import { ask, type landing } from "@/content/site";
import { ExperienceChatArt } from "./experience-chat-art";

type ArtKind = (typeof landing.experience.items)[number]["art"];

const fan = [
  "-translate-x-[38%] translate-y-[8%] -rotate-[18deg]",
  "translate-x-[38%] translate-y-[8%] rotate-[18deg]",
  "-translate-x-[20%] translate-y-[3%] -rotate-[9deg]",
  "translate-x-[20%] translate-y-[3%] rotate-[9deg]",
  "",
];

const star = getCard("major-17");

function ShuffleArt() {
  return (
    <div className="relative grid h-full w-full place-items-center">
      {fan.map((position) => (
        <div
          key={position}
          className={`absolute aspect-[480/820] w-[min(38%,21svh,9.5rem)] md:w-[34%] md:max-w-40 origin-bottom rounded-[8px] shadow-lg shadow-night-950/70 ${position}`}
        >
          <CardBack />
        </div>
      ))}
    </div>
  );
}

function RevealArt() {
  return (
    <div className="perspective-card flex h-full w-full items-center justify-center">
      <div className="aspect-[480/820] w-[min(38%,21svh,9.5rem)] md:w-[34%] md:max-w-40 translate-y-4 -rotate-12 rounded-[8px] shadow-lg shadow-night-950/70">
        <CardBack />
      </div>
      <div className="relative aspect-[480/820] w-[min(38%,21svh,9.5rem)] md:w-[34%] md:max-w-40 -translate-x-2 -translate-y-4 rotate-6 rotate-y-45 rounded-[8px] shadow-[0_0_32px] shadow-candy-400/35">
        <Image
          src={star.image}
          alt=""
          aria-hidden="true"
          fill
          sizes="(width < 768px) min(calc(38vw - 16px), 21svh, 152px), (min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference) and (scripting: enabled) min(18.02svh, calc(17vw - 22px), 160px), (min-width: 512px) 160px, calc(34vw - 14px)"
          className="rounded-[8px] object-cover"
        />
      </div>
    </div>
  );
}

export function ExperienceArt({ kind }: { kind: ArtKind }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-radial from-violet-500/25 via-night-800 to-night-900">
      <div className="bg-moon-glow absolute inset-[8%] opacity-30" />
      <svg viewBox="0 0 320 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
        <path
          d="M0-10Q2-2 9 0 2 2 0 10-2 2-9 0-2-2 0-10Z"
          transform="translate(55 109)"
          className="fill-violet-300/70"
        />
        <path
          d="M0-12Q2-2 10 0 2 2 0 12-2 2-10 0-2-2 0-12Z"
          transform="translate(260 288)"
          className="fill-candy-200/80"
        />
        <circle cx="242" cy="89" r="2" className="fill-candy-200/60" />
        <circle cx="83" cy="313" r="2" className="fill-violet-300/60" />
      </svg>
      {kind === "shuffle" && <ShuffleArt />}
      {kind === "reveal" && <RevealArt />}
      {kind === "question" && <ExperienceChatArt question />}
      {kind === "answer" && <ExperienceChatArt greeting={ask.greeting(star.nameTh)} />}
    </div>
  );
}
