import { useEffect, useState, type ReactNode } from "react";
import { AppSidebar } from "@/components/navigation/AppSidebar";
import { Header } from "@/components/layout/Header";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";

const KEY = "dyvin-sidebar-collapsed";

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setCollapsed(localStorage.getItem(KEY) === "1");
  }, []);

  const toggle = () => {
    setCollapsed((c) => {
      localStorage.setItem(KEY, c ? "0" : "1");
      return !c;
    });
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex min-h-dvh w-full bg-background">
        <aside className="sticky top-0 hidden h-dvh shrink-0 lg:block">
          <AppSidebar collapsed={collapsed} />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="lg:hidden">
            <Sheet>
              <div className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-background/85 px-4 backdrop-blur">
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="size-9" aria-label="Open navigation">
                    <Menu className="size-4" />
                  </Button>
                </SheetTrigger>
                <span className="truncate text-sm font-semibold tracking-tight">{title}</span>
              </div>
              <SheetContent side="left" className="w-[260px] p-0">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <AppSidebar collapsed={false} />
              </SheetContent>
            </Sheet>
          </div>

          <div className="hidden lg:block">
            <Header collapsed={collapsed} onToggleSidebar={toggle} title={title} />
          </div>

          <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            {children}
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
