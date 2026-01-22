import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, RefreshCw, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Email } from '@/types/email';
import { MessageCard } from './MessageCard';
import { SearchInput, IconButton } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

interface Props {
  emails: Email[];
  selectedEmailId: string | null;
  searchQuery: string;
  currentIndex: number;
  totalEmails: number;
  onSearchChange: (query: string) => void;
  onSelectEmail: (id: string) => void;
  showOnMobile?: boolean;
}

export function MessageList({
  emails,
  selectedEmailId,
  searchQuery,
  currentIndex,
  totalEmails,
  onSearchChange,
  onSelectEmail,
  showOnMobile = true,
}: Props) {
  return (
    <aside
      className={cn(
        'w-full lg:w-[360px] h-full flex flex-col shrink-0',
        'bg-card rounded-xl border border-border',
        showOnMobile ? 'flex' : 'hidden lg:flex'
      )}
    >
      {/* Search Header */}
      <header className="p-3 space-y-3 border-b border-border">
        <div className="flex items-center gap-2">
          <SearchInput value={searchQuery} onChange={onSearchChange} placeholder="Search here..." />
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-accent transition-colors">
            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm">Sort</span>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <input type="checkbox" className="w-4 h-4 rounded border-border accent-foreground" />
          <button className="flex items-center gap-1.5 px-2 py-1 hover:bg-accent rounded transition-colors">
            <RefreshCw className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Sync</span>
          </button>
        </div>
      </header>

      {/* Email List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-2">
        <AnimatePresence mode="popLayout">
          {emails.map((email, i) => (
            <motion.div
              key={email.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ delay: i * 0.02 }}
            >
              <MessageCard
                email={email}
                isSelected={email.id === selectedEmailId}
                onClick={() => onSelectEmail(email.id)}
                index={i}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {emails.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
            <Search className="w-8 h-8 mb-2 opacity-50" />
            <p className="text-sm">No messages found</p>
          </div>
        )}
      </div>
    </aside>
  );
}
