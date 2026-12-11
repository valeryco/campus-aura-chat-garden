import { createFileRoute } from "@tanstack/react-router";
import { Menu, PanelLeftOpen, SquarePen } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { Composer } from "@/components/assistant/Composer";
import { EmptyState } from "@/components/assistant/EmptyState";
import { HowItWorks } from "@/components/assistant/HowItWorks";
import { ModelPicker } from "@/components/assistant/ModelPicker";
import { MessageList } from "@/components/assistant/MessageList";
import { ScenariosMenu } from "@/components/assistant/ScenariosMenu";
import { Sidebar } from "@/components/assistant/Sidebar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { ASSISTANT } from "@/lib/assistant/config";
import type { Scenario } from "@/lib/assistant/scenarios";
import { useAssistant } from "@/lib/assistant/use-assistant";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aura · Asistente IA para la UNAL Sede Medellín" },
      {
        name: "description",
        content: "Prototipo de Aura, asistente con IA para estudiantes de la UNAL Sede Medellín: cita fuentes oficiales, protege tus datos y deriva temas sensibles a una persona.",
      },
      { property: "og:title", content: "Aura · Asistente IA para la UNAL Sede Medellín" },
      {
        property: "og:description",
        content: "Prototipo de Aura, asistente con IA para estudiantes de la UNAL Sede Medellín: cita fuentes oficiales, protege tus datos y deriva temas sensibles a una persona.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const a = useAssistant();
  const [draft, setDraft] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [highlight, setHighlight] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const select = (id: string) => {
    a.setActiveId(id);
    setMobileOpen(false);
  };
  const newChat = () => {
    a.newChat();
    setDraft("");
    setMobileOpen(false);
    inputRef.current?.focus();
  };
  const del = (id: string) => {
    const removed = a.remove(id);
    if (removed) {
      toast("Conversación eliminada", {
        description: removed.title,
        action: { label: "Deshacer", onClick: () => a.restore(removed) },
      });
    }
  };
  const pick = (s: Scenario) => {
    a.newChat();
    a.setFailNext(Boolean(s.forceError));
    if (s.newChatOnly) {
      setDraft("");
      setCollapsed(false);
      setMobileOpen(true);
      setHighlight(true);
      setTimeout(() => setHighlight(false), 2600);
      toast("Chat nuevo listo", { description: "Selecciona una conversación anterior en el historial para retomarla." });
      return;
    }
    setDraft(s.prompt);
    requestAnimationFrame(() => inputRef.current?.focus());
  };
  const send = () => {
    a.send(draft);
    setDraft("");
  };

  const sidebar = (onCollapse?: () => void) => (
    <Sidebar
      conversations={a.conversations}
      activeId={a.activeId}
      onSelect={select}
      onNew={newChat}
      onDelete={del}
      highlight={highlight}
      {...(onCollapse ? { onCollapse } : {})}
    />
  );

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      {!collapsed && <div className="hidden w-64 shrink-0 border-r border-sidebar-border md:block">{sidebar(() => setCollapsed(true))}</div>}

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 p-0 md:hidden">
          <SheetTitle className="sr-only">Historial de conversaciones</SheetTitle>
          {sidebar()}
        </SheetContent>
      </Sheet>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-2 px-3">
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon-sm" className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Abrir historial">
              <Menu />
            </Button>
            {collapsed && (
              <>
                <Button variant="ghost" size="icon-sm" className="hidden md:inline-flex" onClick={() => setCollapsed(false)} aria-label="Mostrar historial">
                  <PanelLeftOpen />
                </Button>
                <Button variant="ghost" size="icon-sm" className="hidden md:inline-flex" onClick={newChat} aria-label="Nuevo chat">
                  <SquarePen />
                </Button>
              </>
            )}
            <div className="flex items-center gap-2 px-2">
              <span className="font-semibold">{ASSISTANT.name}</span>
              <span className="hidden text-sm text-muted-foreground lg:inline">{ASSISTANT.organization}</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">Prototipo</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <ModelPicker models={a.models} value={a.model} onChange={a.setModel} disabled={a.busy} />
            <HowItWorks />
            <ScenariosMenu onPick={pick} onReset={() => { a.reset(); setDraft(""); }} />
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          {a.active ? (
            <MessageList
              conversation={a.active}
              pending={a.pending}
              busy={a.busy}
              onRetry={a.retry}
              onTicket={a.setTicket}
            />
          ) : (
            <EmptyState onPick={pick} />
          )}
        </div>

        <Composer
          ref={inputRef}
          value={draft}
          onChange={setDraft}
          onSend={send}
          busy={a.busy}
          failNext={a.failNext}
          onCancelFail={() => a.setFailNext(false)}
        />
      </main>
    </div>
  );
}
