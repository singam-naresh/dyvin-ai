import { useState, useEffect } from "react";
import { PanelLeftClose, PanelLeftOpen, Moon, Sun } from "lucide-react";
import { icons } from "@/lib/icons";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "@/lib/theme/theme-provider";
import { GlobalSearchModal } from "@/components/navigation/GlobalSearchModal";
import { NotificationCenter } from "@/components/navigation/NotificationCenter";

export function Header({
  collapsed,
  onToggleSidebar,
  title,
}: {
  collapsed: boolean;
  onToggleSidebar: () => void;
  title: string;
}) {
  const { resolved, toggle } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-background/85 px-4 backdrop-blur sm:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="size-9 shrink-0"
          onClick={onToggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <PanelLeftOpen className="size-4" />
          ) : (
            <PanelLeftClose className="size-4" />
          )}
        </Button>

        <h1 className="min-w-0 truncate text-sm font-semibold tracking-tight">{title}</h1>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden md:block">
            <Select defaultValue="30d">
              <SelectTrigger className="h-9 w-[124px] text-[13px]" aria-label="Date range">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="12mo">Last 12 months</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="hidden lg:block">
            <Select defaultValue="all">
              <SelectTrigger className="h-9 w-[132px] text-[13px]" aria-label="AI model filter">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All models</SelectItem>
                <SelectItem value="chatgpt">ChatGPT</SelectItem>
                <SelectItem value="claude">Claude</SelectItem>
                <SelectItem value="gemini">Gemini</SelectItem>
                <SelectItem value="perplexity">Perplexity</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button variant="outline" size="sm" className="hidden h-9 sm:inline-flex cursor-pointer" onClick={() => alert("Exporting active analytics dataset...")}>
            <icons.export className="size-4" aria-hidden />
            Export
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="size-9 cursor-pointer"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
          >
            <icons.search className="size-4" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="size-9 cursor-pointer relative"
            aria-label="Notifications"
            onClick={() => setNotificationsOpen(true)}
          >
            <icons.notifications className="size-4 text-muted-foreground hover:text-foreground" />
            <span className="absolute top-2.5 right-2.5 size-1.5 rounded-full bg-foreground" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="size-9 cursor-pointer"
            onClick={toggle}
            aria-label={resolved === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {resolved === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-subtle text-[11px] font-semibold text-muted-foreground">
            AK
          </span>
        </div>
      </header>

      <GlobalSearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <NotificationCenter isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
    </>
  );
}
