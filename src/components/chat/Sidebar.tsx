import { MessageSquare, Plus, ShieldCheck } from "lucide-react";
import { SAMPLE_CONVERSATIONS } from "@/lib/demo-chat";

interface SidebarProps {
  onNewChat: () => void;
}

export function Sidebar({ onNewChat }: SidebarProps) {
  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center gap-2.5 px-5 pt-6 pb-5">
        <span className="grid size-8 place-items-center rounded-lg bg-primary font-display text-base font-bold text-primary-foreground">
          S
        </span>
        <span className="font-display text-lg font-semibold tracking-tight">SANJ AI</span>
      </div>

      <div className="px-3">
        <button
          type="button"
          onClick={onNewChat}
          className="flex w-full items-center gap-2 rounded-lg border border-sidebar-border bg-background px-3 py-2.5 text-sm font-medium transition-colors hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
          <Plus className="size-4" aria-hidden />
          New chat
        </button>
      </div>

      <nav aria-label="Sample conversations" className="mt-6 flex-1 overflow-y-auto px-3">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Examples (not real history)
        </p>
        <ul className="space-y-0.5">
          {SAMPLE_CONVERSATIONS.map((title) => (
            <li key={title}>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground">
                <MessageSquare className="size-4 shrink-0" aria-hidden />
                <span className="truncate">{title}</span>
              </div>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="border-t border-sidebar-border px-5 py-4 text-xs text-muted-foreground">
        <p className="flex items-center gap-1.5 font-medium text-sidebar-foreground">
          <ShieldCheck className="size-3.5" aria-hidden /> Demo prototype
        </p>
        <p className="mt-1 leading-relaxed">
          Messages stay in this browser session and are not sent to any AI provider.
        </p>
      </footer>
    </div>
  );
}
