import { Cpu } from "lucide-react";
import type { FreeModel } from "@/lib/assistant/free-models";

interface Props {
  models: FreeModel[] | null;
  value: string;
  onChange: (id: string) => void;
  disabled: boolean;
}

export function ModelPicker({ models, value, onChange, disabled }: Props) {
  if (models && models.length === 0) {
    return <span className="text-xs text-muted-foreground">Modelos no disponibles</span>;
  }
  return (
    <label className="flex items-center gap-1.5 rounded-full border border-border px-2 py-1 text-xs text-muted-foreground">
      <Cpu className="size-3.5 shrink-0" />
      <span className="sr-only">Modelo gratuito</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled || !models}
        className="max-w-36 truncate bg-transparent text-foreground outline-hidden sm:max-w-48"
      >
        {!models && <option>Cargando modelos…</option>}
        {models?.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name} · gratis
          </option>
        ))}
      </select>
    </label>
  );
}
