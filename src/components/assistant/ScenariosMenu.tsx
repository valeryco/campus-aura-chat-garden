import { Compass, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SCENARIOS, type Scenario } from "@/lib/assistant/scenarios";

export function ScenariosMenu({ onPick, onReset }: { onPick: (s: Scenario) => void; onReset: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="rounded-full">
          <Compass /> Escenarios
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-2">
        <div className="px-2 pb-2 pt-1">
          <div className="text-sm font-semibold">Explorar escenarios</div>
          <p className="text-xs text-muted-foreground">Cada uno abre un chat nuevo con una consulta lista para enviar.</p>
        </div>
        <ul>
          {SCENARIOS.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  onPick(s);
                  setOpen(false);
                }}
                className="flex w-full items-start gap-3 rounded-lg p-2 text-left transition-colors hover:bg-muted"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-[11px] font-medium">
                  {s.n}
                </span>
                <span>
                  <span className="block text-sm font-medium">{s.title}</span>
                  <span className="block text-xs text-muted-foreground">{s.description}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-1 border-t border-border pt-1">
          <button
            type="button"
            onClick={() => {
              onReset();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-lg p-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <RotateCcw className="size-3.5" /> Restablecer la demo
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
