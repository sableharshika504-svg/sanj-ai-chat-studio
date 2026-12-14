import { createFileRoute } from "@tanstack/react-router";
import { Lock, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Composer } from "@/components/chat/Composer";
import { MessageList } from "@/components/chat/MessageList";
import { ModelPicker } from "@/components/chat/ModelPicker";
import { Sidebar } from "@/components/chat/Sidebar";
import { ThemeToggle } from "@/components/chat/ThemeToggle";
import {
  DEMO_MODELS,
  DEMO_REPLY_DELAY_MS,
  PROMPT_SUGGESTIONS,
  canSend,
  createDemoReply,
  newId,
  type ChatMessage,
} from "@/lib/demo-chat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SANJ AI — Chat prototype" },
      { name: "description", content: "A clean chat workspace prototype. Demo mode: no AI model is connected yet." },
      { property: "og:title", content: "SANJ AI — Chat prototype" },
      { property: "og:description", content: "A clean chat workspace prototype. Demo mode: no AI model is connected yet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChatPage,
});

function ChatPage() {
  // All chat state lives in memory only: closing or reloading the tab clears it.
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [modelId, setModelId] = useState(DEMO_MODELS[0]?.id ?? "");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  // Close the mobile sidebar with Escape.
  useEffect(() => {
    if (!sidebarOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSidebarOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sidebarOpen]);

  function send(text: string) {
    if (!canSend(text, isLoading)) return;
    const modelName = DEMO_MODELS.find((m) => m.id === modelId)?.name ?? "Demo model";
    setMessages((prev) => [...prev, { id: newId(), role: "user", content: text.trim() }]);
    setInput("");
    setIsLoading(true);
    timer.current = setTimeout(() => {
      setMessages((prev) => [...prev, { id: newId(), role: "assistant", content: createDemoReply(text, modelName) }]);
      setIsLoading(false);
    }, DEMO_REPLY_DELAY_MS);
  }

  function newChat() {
    if (timer.current) clearTimeout(timer.current);
    setMessages([]);
    setInput("");
    setIsLoading(false);
    setSidebarOpen(false);
    document.getElementById("composer")?.focus();
  }

  const empty = messages.length === 0;

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <aside className="hidden w-72 shrink-0 border-r border-sidebar-border md:block">
        <Sidebar onNewChat={newChat} />
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-foreground/40" onClick={() => setSidebarOpen(false)} />
          <aside className="relative h-full w-72 max-w-[85%] shadow-xl">
            <Sidebar onNewChat={newChat} />
            <button
              type="button"
              autoFocus
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
              className="absolute top-5 right-3 grid size-9 place-items-center rounded-lg text-muted-foreground hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-ring"
            >
              <X className="size-4" />
            </button>
          </aside>
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-2 px-3 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring md:hidden"
            >
              <Menu className="size-5" />
            </button>
            <ModelPicker value={modelId} onChange={setModelId} />
          </div>
          <ThemeToggle />
        </header>

        <div className="flex-1 overflow-y-auto">
          {empty ? (
            <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center px-4 py-10">
              <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                What can we explore today?
              </h1>
              <p className="mt-3 max-w-xl text-lg text-muted-foreground">
                Ask anything to try the SANJ AI workspace. This is a UI prototype — replies are placeholders until a model is connected.
              </p>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {PROMPT_SUGGESTIONS.map((s) => (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => send(s.prompt)}
                    className="group rounded-xl border border-border bg-card p-4 text-left transition-colors hover:border-primary/50 hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <span className="block font-display font-medium">{s.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{s.prompt}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <MessageList messages={messages} isLoading={isLoading} />
          )}
        </div>

        <div className="mx-auto w-full max-w-3xl px-4 pb-4">
          <Composer value={input} onChange={setInput} onSubmit={() => send(input)} isLoading={isLoading} />
          <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Lock className="size-3 shrink-0" aria-hidden />
            Privacy: demo messages stay in this browser session and are not sent to an AI provider.
          </p>
        </div>
      </main>
    </div>
  );
}
