import { useEffect, useRef } from "react";
import type { ChatMessage } from "@/lib/demo-chat";

// Renders **bold** segments only; everything else is plain text (no HTML injection).
function renderText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function MessageList({ messages, isLoading }: { messages: ChatMessage[]; isLoading: boolean }) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isLoading]);

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8" aria-live="polite">
      {messages.map((m) =>
        m.role === "user" ? (
          <div key={m.id} className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-br-md bg-secondary px-4 py-3 whitespace-pre-wrap">
              {m.content}
            </div>
          </div>
        ) : (
          <div key={m.id} className="flex gap-3">
            <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground" aria-hidden>
              S
            </span>
            <div className="min-w-0 flex-1">
              <p className="mb-1 text-xs font-medium text-muted-foreground">SANJ AI · demo placeholder</p>
              <div className="leading-relaxed whitespace-pre-wrap">{renderText(m.content)}</div>
            </div>
          </div>
        ),
      )}
      {isLoading && (
        <div className="flex items-center gap-3" role="status">
          <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary font-display text-sm font-bold text-primary-foreground" aria-hidden>S</span>
          <span className="flex gap-1" aria-hidden>
            {[0, 150, 300].map((d) => (
              <span key={d} className="size-2 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${d}ms` }} />
            ))}
          </span>
          <span className="sr-only">Preparing demo reply…</span>
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
