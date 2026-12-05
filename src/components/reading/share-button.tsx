"use client";

import { Download, LoaderCircle } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { toast } from "sonner";
import { share } from "@/content/site";
import type { DrawnCard, Topic } from "@/content/types";
import { downloadFile } from "./share/download";
import { ShareImage, SHARE_HEIGHT, SHARE_WIDTH } from "./share-image";

import { viewportReveal } from "./reveal-motion";

export interface ShareButtonProps {
  question: string;
  /** Misa's answer; the image falls back to the card's advice without it. */
  summary?: string;
  topic: Topic;
  drawn: DrawnCard[];
}

/** Embed a same-origin image as a data URL, so the exporter never has to wait for a network load. */
async function toDataUrl(src: string) {
  const blob = await (await fetch(src)).blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

export function ShareButton({ question, summary, topic, drawn }: ShareButtonProps) {
  const reduced = !!useReducedMotion();
  const [busy, setBusy] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [faces, setFaces] = useState<string[]>();
  const container = useRef<HTMLDivElement>(null);

  async function save() {
    if (busy) return;
    flushSync(() => setBusy(true));

    try {
      // iOS Safari / in-app browsers (LINE) draw the SVG snapshot before <img> loads, leaving blank cards.
      // Inline the card faces as data URLs first, then render the capture node.
      const embedded = await Promise.all(drawn.map(({ card }) => toDataUrl(card.image).catch(() => card.image)));
      flushSync(() => {
        setFaces(embedded);
        setCapturing(true);
      });

      const node = container.current?.firstElementChild;
      if (!(node instanceof HTMLElement)) throw new Error();

      let png: string;
      try {
        const [{ toPng }] = await Promise.all([
          import("html-to-image"),
          document.fonts.ready,
          ...Array.from(node.querySelectorAll("img"), (image) => image.decode()),
        ]);
        const options = { pixelRatio: 1, cacheBust: false, width: SHARE_WIDTH, height: SHARE_HEIGHT };
        // WebKit decodes images inside the SVG lazily: the first pass warms them up, the second is complete.
        await toPng(node, options);
        png = await toPng(node, options);
      } finally {
        setCapturing(false);
      }

      const blob = await (await fetch(png)).blob();
      const file = new File([blob], share.fileName, { type: "image/png" });
      const data = { files: [file] };

      // Phones/tablets: native share sheet. Desktop: plain download (the OS share window is awkward there).
      const touch = window.matchMedia("(pointer: coarse)").matches;
      if (touch && navigator.canShare?.(data)) {
        try {
          await navigator.share(data);
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
          // Rendering the PNG can outlast the browser's transient user activation.
          if (!(error instanceof DOMException) || error.name !== "NotAllowedError") throw error;
          downloadFile(file);
        }
      } else {
        downloadFile(file);
      }
      toast.success(share.done);
    } catch {
      toast.error(share.failed);
    } finally {
      setCapturing(false);
      setBusy(false);
    }
  }

  const Icon = busy ? LoaderCircle : Download;

  return (
    <>
      <motion.button
        {...viewportReveal(reduced)}
        type="button"
        onClick={save}
        disabled={busy}
        aria-busy={busy}
        className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-violet-300 px-5 py-2 text-violet-300 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 disabled:opacity-50"
      >
        <Icon aria-hidden="true" className={busy ? "size-4 shrink-0 motion-safe:animate-spin" : "size-4 shrink-0"} />
        {busy ? share.generating : share.button}
      </motion.button>
      {capturing && (
        <div ref={container} aria-hidden="true" className="pointer-events-none fixed top-0 left-[-10000px]">
          <ShareImage question={question} summary={summary} topic={topic} drawn={drawn} faces={faces} />
        </div>
      )}
    </>
  );
}
