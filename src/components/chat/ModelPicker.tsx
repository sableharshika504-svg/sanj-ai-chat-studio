import { ChevronDown } from "lucide-react";
import { DEMO_MODELS } from "@/lib/demo-chat";

interface ModelPickerProps {
  value: string;
  onChange: (id: string) => void;
}

// A native <select> keeps this fully keyboard accessible and easy to edit.
export function ModelPicker({ value, onChange }: ModelPickerProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor="model-picker" className="sr-only">
        Model
      </label>
      <div className="relative">
        <select
          id="model-picker"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none rounded-lg border border-border bg-card py-1.5 pr-8 pl-3 font-display text-sm font-medium focus-visible:outline-2 focus-visible:outline-ring"
        >
          {DEMO_MODELS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} (demo)
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
      </div>
      <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
        Demo mode — not connected
      </span>
    </div>
  );
}
