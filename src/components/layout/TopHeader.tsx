import { Search, Bell, Calendar, Plus, Mail, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IconButton } from '@/components/ui/primitives';

interface Props {
  title: string;
  subtitle: string;
  onMenuClick?: () => void;
}

export function TopHeader({ title, subtitle, onMenuClick }: Props) {
  return (
    <header className="h-[72px] bg-card flex items-center justify-between px-6 border-b border-border">
      {/* Left Section */}
      <div className="flex items-center gap-4 min-w-0">
        <IconButton
          icon={Menu}
          onClick={onMenuClick}
          className="lg:hidden shrink-0"
        />

        {/* Mail Icon Circle */}
        <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center shrink-0 bg-card">
          <Mail className="w-5 h-5 text-foreground/70" />
        </div>

        {/* Title & Subtitle */}
        <div className="flex flex-col justify-center min-w-0">
          <h1 className="text-base font-bold text-foreground leading-tight">{title}</h1>
          <p className="text-xs text-muted-foreground truncate hidden sm:block font-medium">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Right Section */}
      <nav className="flex items-center gap-3">
        <IconButton icon={Search} className="text-muted-foreground hover:text-foreground" />

        <div className="relative">
          <IconButton icon={Bell} className="text-muted-foreground hover:text-foreground" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-card" />
        </div>

        <div className="h-6 w-px bg-border mx-1 hidden md:block" />

        <Button
          variant="outline"
          className="hidden md:flex items-center gap-2 h-9 border-border text-foreground hover:bg-secondary hover:text-foreground font-medium rounded-lg"
        >
          <Calendar className="w-4 h-4 text-muted-foreground" />
          Calendar
        </Button>

        <Button
          className="hidden sm:flex items-center gap-2 h-9 bg-foreground text-background hover:bg-foreground/90 font-medium rounded-lg px-4"
        >
          <Plus className="w-4 h-4" />
          Compose New Email
        </Button>

        <Button size="icon" className="sm:hidden w-9 h-9 bg-foreground text-background">
          <Plus className="w-4 h-4" />
        </Button>
      </nav>
    </header>
  );
}
