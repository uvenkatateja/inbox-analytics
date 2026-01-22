import { motion } from 'framer-motion';
import { Paperclip } from 'lucide-react';
import { Email } from '@/types/email';
import { cn } from '@/lib/utils';
import { getInitials, formatTime } from '@/lib/email-utils';
import { Avatar } from '@/components/ui/primitives';

interface Props {
  email: Email;
  isSelected: boolean;
  onClick: () => void;
  index?: number;
}

export function MessageCard({ email, isSelected, onClick, index = 0 }: Props) {
  const { sender, subject, preview, timestamp, isRead, hasAttachment } = email;

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.99 }}
      className={cn(
        'w-full p-3 text-left transition-all rounded-lg border',
        'flex gap-3',
        isSelected
          ? 'bg-blue-50/50 dark:bg-blue-950/20 border-border'
          : 'bg-card border-transparent hover:border-border hover:bg-accent/50'
      )}
    >
      <Avatar initials={getInitials(sender.name)} src={sender.avatar} colorIndex={index} />

      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-between gap-2 mb-0.5">
          <span className={cn('text-sm truncate', !isRead ? 'font-semibold' : 'text-foreground/80')}>
            {sender.name}
          </span>
          <time className="text-xs text-muted-foreground shrink-0">{formatTime(timestamp)}</time>
        </header>

        <h3 className={cn('text-sm mb-1 truncate', !isRead ? 'font-medium' : 'text-foreground/80')}>
          {subject}
        </h3>

        <footer className="flex items-center gap-2">
          <p className="text-xs text-muted-foreground line-clamp-2 flex-1">{preview}</p>
          {hasAttachment && <Paperclip className="w-3.5 h-3.5 text-muted-foreground/50 shrink-0" />}
        </footer>
      </div>
    </motion.button>
  );
}
