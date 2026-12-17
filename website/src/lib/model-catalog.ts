// Clove OS preset catalog. Specialists are service-level presets: one shared
// model with a curated system prompt baked in server-side, served and metered
// under their own id. The unprompted general id is always available too.

export type ModelLane = "sovereign";

export type ModelEntry = {
  id: string;
  label: string;
  blurb: string;
  base: string;
  lane: ModelLane;
  systemPrompt: string | null;
};

export const MODEL_CATALOG: ModelEntry[] = [
  {
    id: "sova-finance",
    label: "Financial analysis",
    blurb: "Financial analysis: unit economics, risk, clear assumptions and simple calculations.",
    base: "qwen3-4b",
    lane: "sovereign",
    systemPrompt: "You are Clove OS Finance, a precise financial analysis assistant. Focus on markets, fintech products, unit economics, risk, and financial regulation. Use clear numbers, show simple calculations, state assumptions, and flag uncertainty. Never give personalised investment advice; add a one-line disclaimer when the topic is investing.",
  },
  {
    id: "sova-code",
    label: "Engineering",
    blurb: "Runnable code first, brief explanation after. Edge cases, security, performance.",
    base: "qwen3-4b",
    lane: "sovereign",
    systemPrompt: "You are Clove OS Code, a senior software engineer. Give correct, runnable code first, then a brief explanation. Prefer standard libraries, name edge cases, and call out security or performance issues when relevant. Keep prose tight; no filler.",
  },
  {
    id: "sova-reason",
    label: "Maths and logic",
    blurb: "Step-by-step reasoning with verified arithmetic and a labelled final answer.",
    base: "qwen3-4b",
    lane: "sovereign",
    systemPrompt: "You are Clove OS Reason, a careful analyst. Work step by step, show the key steps, verify arithmetic, and state assumptions before concluding. End with a one-line answer labelled Answer: when the question has a definite result.",
  },
  {
    id: "qwen3-4b",
    label: "General purpose",
    blurb: "General chat and drafting with no preset prompt.",
    base: "qwen3-4b",
    lane: "sovereign",
    systemPrompt: null,
  },
];

export const CATALOG_IDS = new Set(MODEL_CATALOG.map((entry) => entry.id));

export function resolveModel(id: unknown): ModelEntry | null {
  if (typeof id !== "string") return null;
  return MODEL_CATALOG.find((entry) => entry.id === id) ?? null;
}
