import { MessageSquare, MoreHorizontal, PanelLeftClose, SquarePen, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { groupByDate } from "@/lib/assistant/history";
import { ASSISTANT } from "@/lib/assistant/config";
import type { Conversation } from "@/lib/assistant/types";
import { cn } from "@/lib/utils";
import { AuraMark } from "./AuraMark";

interface Props {
  conversations: Conversation[] | null;
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onCollapse?: () => void;
  highlight?: boolean;
}

export function Sidebar({ conversations, activeId, onSelect, onNew, onDelete, onCollapse, highlight }: Props) {
  const [toDelete, setToDelete] = useState<Conversation | null>(null);
  const groups = conversations ? groupByDate(conversations) : [];

  return (
    <aside className="flex h-full w-full flex-col bg-sidebar text-sidebar-foreground">
      <div className="flex items-center justify-between px-3 pb-2 pt-3">
        <div className="flex items-center gap-2 px-1">
          <AuraMark className="size-6" />
          <span className="font-semibold tracking-tight">{ASSISTANT.name}</span>
        </div>
        {onCollapse && (
          <Button variant="ghost" size="icon-sm" onClick={onCollapse} aria-label="Ocultar historial">
            <PanelLeftClose />
          </Button>
        )}
      </div>
      <div className="px-3 pb-3">
        <Button variant="sidebar" className="w-full rounded-xl" onClick={onNew}>
          <SquarePen /> Nuevo chat
        </Button>
      </div>

      <nav
        aria-label="Historial de conversaciones"
        className={cn(
          "mx-2 flex-1 overflow-y-auto rounded-xl px-1 pb-4 transition-shadow",
          highlight && "ring-2 ring-ring/60 ring-offset-2 ring-offset-sidebar",
        )}
      >
        {conversations === null && (
          <div className="space-y-2 px-2 pt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-7 animate-pulse rounded-lg bg-sidebar-accent" />
            ))}
          </div>
        )}
        {conversations?.length === 0 && (
          <p className="px-3 pt-4 text-sm text-muted-foreground">Aún no tienes conversaciones. Empieza un nuevo chat.</p>
        )}
        {groups.map((g) => (
          <div key={g.label} className="pt-3">
            <h2 className="px-2 pb-1 text-[11px] font-medium text-muted-foreground">{g.label}</h2>
            <ul>
              {g.items.map((c) => (
                <li key={c.id} className="group relative">
                  <button
                    type="button"
                    onClick={() => onSelect(c.id)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg py-1.5 pl-2 pr-8 text-left text-sm transition-colors",
                      c.id === activeId ? "bg-sidebar-accent font-medium" : "hover:bg-sidebar-accent/70",
                    )}
                  >
                    <MessageSquare className="size-3.5 shrink-0 text-muted-foreground" />
                    <span className="truncate">{c.title}</span>
                  </button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        aria-label={`Opciones de ${c.title}`}
                        className="absolute right-1 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground opacity-0 transition-opacity hover:bg-card hover:text-foreground focus-visible:opacity-100 group-hover:opacity-100 data-[state=open]:opacity-100"
                      >
                        <MoreHorizontal className="size-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-40">
                      <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={() => setToDelete(c)}>
                        <Trash2 className="size-4" /> Eliminar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2.5 rounded-lg px-1">
          <span className="flex size-8 items-center justify-center rounded-full bg-sidebar-accent text-xs font-semibold">LG</span>
          <div className="min-w-0 text-sm leading-tight">
            <div className="truncate font-medium">Estudiante</div>
            <div className="truncate text-xs text-muted-foreground">Facultad de Minas · Pregrado</div>
          </div>
        </div>
      </div>

      <AlertDialog open={toDelete !== null} onOpenChange={(o) => !o && setToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar esta conversación?</AlertDialogTitle>
            <AlertDialogDescription>
              Se eliminará «{toDelete?.title}» de tu historial. Podrás deshacerlo durante unos segundos.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (toDelete) onDelete(toDelete.id);
                setToDelete(null);
              }}
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </aside>
  );
}
