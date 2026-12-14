import { ArrowUp } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { canSend } from "@/lib/demo-chat";

interface ComposerProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export function Composer({ value, onChange, onSubmit, isLoading }: ComposerProps) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const enabled = canSend(value, isLoading);

  // Grow the box with its content, up to a limit.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [value]);

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter sends, Shift+Enter adds a new line.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      if (enabled) onSubmit();
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (enabled) onSubmit();
      }}
      className="rounded-2xl border border-border bg-card p-2 shadow-sm transition-shadow focus-within:border-ring focus-within:shadow-md"
    >
      <label htmlFor="composer" className="sr-only">
        Message SANJ AI
      </label>
      <textarea
        id="composer"
        ref={ref}
        rows={2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Message SANJ AI (demo)…"
        className="block w-full resize-none bg-transparent px-3 py-2.5 text-base outline-hidden placeholder:text-muted-foreground"
      />
      <div className="flex items-center justify-between gap-2 px-2 pb-1">
        <span className="text-xs text-muted-foreground">Enter to send · Shift+Enter for new line</span>
        <button
          type="submit"
          disabled={!enabled}
          aria-label="Send message"
          className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowUp className="size-4" aria-hidden />
        </button>
      </div>
    </form>
  );
}
