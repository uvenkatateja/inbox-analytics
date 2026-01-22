import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutGrid, Mail, Clock, CheckSquare, Users, Grid3X3, Star, FileText,
  Settings, HelpCircle, ChevronRight, X,
} from 'lucide-react';
import { navItems, appIntegrations } from '@/data/mockEmails';
import { SectionLabel, AppItem, IconButton, Avatar } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  overview: LayoutGrid,
  messages: Mail,
  vacation: Clock,
  tasks: CheckSquare,
  staff: Users,
  apps: Grid3X3,
  perks: Star,
  files: FileText,
};

interface Props {
  isCollapsed: boolean;
  activeNavId: string;
  onToggle: () => void;
  onNavSelect: (id: string) => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function AppSidebar({
  isCollapsed,
  activeNavId,
  onNavSelect,
  isMobileOpen = false,
  onMobileClose,
}: Props) {
  const content = (
    <>
      {/* Logo Header */}
      <header className="h-[72px] px-4 flex items-center gap-3 border-b border-border">
        {/* Logo */}
        <div className="w-10 h-10 rounded-full bg-foreground flex items-center justify-center shrink-0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-background">
            <circle cx="12" cy="12" r="3" fill="currentColor" />
            <circle cx="19" cy="12" r="3" fill="currentColor" fillOpacity="0.5" />
            <circle cx="5" cy="12" r="3" fill="currentColor" fillOpacity="0.5" />
            <circle cx="12" cy="19" r="3" fill="currentColor" fillOpacity="0.5" />
            <circle cx="12" cy="5" r="3" fill="currentColor" fillOpacity="0.5" />
          </svg>
        </div>

        {!isCollapsed && (
          <>
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <span className="font-bold text-sm tracking-tight text-foreground leading-none mb-0.5">Inbox Analytics</span>
              <span className="text-[11px] text-muted-foreground font-medium truncate">Dashboard</span>
            </div>

            <button className="w-6 h-6 flex items-center justify-center rounded-md border border-border hover:bg-accent transition-colors text-muted-foreground">
              <span className="text-xs">v</span>
            </button>
          </>
        )}
      </header>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <SectionLabel>Menu</SectionLabel>

        <ul className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = iconMap[item.id] || LayoutGrid;
            const isActive = item.id === activeNavId;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onNavSelect(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3.5 px-3 py-2.5 rounded-lg transition-all relative group',
                    isActive
                      ? 'bg-accent/80 text-foreground font-medium'
                      : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground'
                  )}
                >
                  {/* Active indicator bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-foreground rounded-r-full"
                    />
                  )}
                  <Icon className={cn("w-[18px] h-[18px] shrink-0 stroke-[1.5]", isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")} />
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left text-[13.5px] leading-none">{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-muted rounded-md min-w-[20px] text-center border border-border/50">{item.badge}</span>
                      )}
                    </>
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Apps Section */}
        {!isCollapsed && (
          <div className="mt-6">
            <SectionLabel>Apps</SectionLabel>
            <ul className="space-y-0.5 px-3">
              {appIntegrations.map((app) => (
                <li key={app.id}>
                  <AppItem name={app.name} color={app.color} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-border space-y-0.5">
        <NavButton icon={Settings} label="Preferences" collapsed={isCollapsed} />
        <NavButton icon={HelpCircle} label="Help" collapsed={isCollapsed} />
      </div>

      {/* User Profile */}
      <div className="p-3 border-t border-border">
        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent cursor-pointer transition-colors">
          <Avatar initials="JS" size="md" colorIndex={2} />
          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">John Smith</p>
                <p className="text-xs text-muted-foreground truncate">john.smith@inboxanalytics.com</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
            </>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: isCollapsed ? 72 : 220 }}
        className="h-screen bg-card border-r border-border flex-col shrink-0 hidden lg:flex"
      >
        {content}
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              className="fixed left-0 top-0 h-screen w-[260px] bg-card border-r border-border flex flex-col z-50 lg:hidden"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// Simple nav button
const NavButton = ({ icon: Icon, label, collapsed }: { icon: LucideIcon; label: string; collapsed: boolean }) => (
  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground transition-colors">
    <Icon className="w-5 h-5" />
    {!collapsed && <span className="text-sm">{label}</span>}
  </button>
);
