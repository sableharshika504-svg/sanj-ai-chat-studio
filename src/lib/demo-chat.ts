// Demo-only chat logic. Nothing here talks to an AI provider.
// When a real model is connected, replace `createDemoReply` with a call to a
// secure server-side route (see README "Next milestones").

export type Role = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
}

export interface DemoModel {
  id: string;
  name: string;
  description: string;
}

// Edit this list to rename or add demo options in the model picker.
export const DEMO_MODELS: DemoModel[] = [
  { id: "sanj-quick", name: "SANJ Quick", description: "Placeholder for a fast, everyday model" },
  { id: "sanj-reasoning", name: "SANJ Reasoning", description: "Placeholder for a step-by-step model" },
  { id: "sanj-creative", name: "SANJ Creative", description: "Placeholder for a writing-focused model" },
];

export const PROMPT_SUGGESTIONS = [
  { title: "Explain a concept", prompt: "Explain how photosynthesis works in simple terms." },
  { title: "Plan something", prompt: "Help me plan a relaxed weekend trip on a small budget." },
  { title: "Write a draft", prompt: "Draft a friendly email inviting my team to a lunch." },
  { title: "Brainstorm ideas", prompt: "Give me ideas for a beginner coding project." },
];

// Clearly labeled samples so the sidebar isn't empty. They are not real history.
export const SAMPLE_CONVERSATIONS = [
  "Sample: Trip planning ideas",
  "Sample: Explaining black holes",
  "Sample: Email draft for team",
];

export const DEMO_REPLY_DELAY_MS = 900;

/** Builds the transparent placeholder reply. Always states that no AI is connected. */
export function createDemoReply(userText: string, modelName: string): string {
  const preview = userText.trim().slice(0, 80);
  return [
    `**Demo reply — no AI model is connected yet.**`,
    ``,
    `This is a UI prototype of SANJ AI. Your message ("${preview}${userText.trim().length > 80 ? "…" : ""}") was not sent anywhere and stays in this browser tab.`,
    ``,
    `You picked **${modelName}**, which is a demo option only. Once a real model is connected through a secure server, actual answers will appear here.`,
  ].join("\n");
}

/** A message can be sent only when it has visible text and nothing is loading. */
export function canSend(text: string, isLoading: boolean): boolean {
  return !isLoading && text.trim().length > 0;
}

let counter = 0;
export function newId(): string {
  counter += 1;
  return `${Date.now()}-${counter}`;
}
