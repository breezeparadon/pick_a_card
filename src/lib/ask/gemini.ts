import { ApiError, GoogleGenAI } from "@google/genai";
import { DEFAULT_GEMINI_MODEL } from "@/lib/config";
import { buildAskPrompt } from "./prompt";
import type { AskRequest } from "./types";

type GeminiResult =
  | { ok: true; answer: string }
  | { ok: false; error: "quota_exhausted" | "unknown" };

export async function askGemini(apiKey: string, request: AskRequest): Promise<GeminiResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20_000);
  try {
    const ai = new GoogleGenAI({ apiKey });
    const { systemInstruction, contents } = buildAskPrompt(request);
    const result = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL,
      contents,
      config: { systemInstruction, maxOutputTokens: 600, temperature: 0.8, abortSignal: controller.signal },
    });
    const answer = result.text?.trim();
    if (!answer) throw new Error("Gemini returned an empty answer");
    return { ok: true, answer };
  } catch (error) {
    console.error("Gemini request failed", error);
    const exhausted = error instanceof ApiError
      && (error.status === 429 || error.message.includes("RESOURCE_EXHAUSTED"));
    return { ok: false, error: exhausted ? "quota_exhausted" : "unknown" };
  } finally {
    clearTimeout(timeout);
  }
}
