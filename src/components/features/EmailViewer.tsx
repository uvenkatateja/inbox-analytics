import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Archive, Trash2, Clock, ChevronLeft, ChevronRight,
  Star, Reply, Printer, MoreHorizontal, FileText, Download, Paperclip,
} from 'lucide-react';
import { Email } from '@/types/email';
import { cn } from '@/lib/utils';
import { getInitials, formatDateTime } from '@/lib/email-utils';
import { Avatar, IconButton, ToolbarButton } from '@/components/ui/primitives';

interface Props {
  email: Email | null;
  currentIndex: number;
  totalEmails: number;
  onToggleStar: (id: string) => void;
  onDelete: (id: string) => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onBack?: () => void;
  showOnMobile?: boolean;
  colorIndex?: number;
}

export function EmailViewer({
  email,
  currentIndex,
  totalEmails,
  onToggleStar,
  onDelete,
  onNavigate,
  onBack,
  showOnMobile = false,
  colorIndex = 0,
}: Props) {
  if (!email) return <EmptyViewer />;

  return (
    <main
      className={cn(
        'flex-1 flex flex-col overflow-hidden',
        'bg-card rounded-xl border border-border',
        showOnMobile ? 'flex' : 'hidden lg:flex'
      )}
    >
      {/* Toolbar */}
      <header className="h-12 px-4 flex items-center justify-between border-b border-border">
        <nav className="flex items-center gap-1">
          <ToolbarButton icon={ArrowLeft} label="Return" onClick={onBack} />
          <div className="h-4 w-px bg-border mx-2" />
          <IconButton icon={Archive} size="sm" />
          <IconButton icon={Trash2} size="sm" onClick={() => onDelete(email.id)} />
          <IconButton icon={Clock} size="sm" />
        </nav>

        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <IconButton icon={ChevronLeft} size="sm" onClick={() => onNavigate('prev')} disabled={currentIndex <= 1} />
          <span className="tabular-nums text-xs">{currentIndex} of {totalEmails}</span>
          <IconButton icon={ChevronRight} size="sm" onClick={() => onNavigate('next')} disabled={currentIndex >= totalEmails} />
        </div>
      </header>

      {/* Email Content */}
      <AnimatePresence mode="wait">
        <motion.article
          key={email.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex-1 overflow-y-auto scrollbar-thin p-6"
        >
          <EmailHeader email={email} onToggleStar={() => onToggleStar(email.id)} colorIndex={colorIndex} />
          <EmailBody subject={email.subject} body={email.body} />
          {email.attachments?.length > 0 && <AttachmentSection attachments={email.attachments} />}
        </motion.article>
      </AnimatePresence>
    </main>
  );
}

const EmptyViewer = () => (
  <div className="flex-1 items-center justify-center bg-card rounded-xl border border-border hidden lg:flex">
    <div className="text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent flex items-center justify-center">
        <FileText className="w-8 h-8 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground">Select an email to view</p>
    </div>
  </div>
);

const EmailHeader = ({ email, onToggleStar, colorIndex = 0 }: { email: Email; onToggleStar: () => void; colorIndex?: number }) => (
  <header className="flex items-start justify-between gap-4 mb-6">
    <div className="flex gap-3">
      <Avatar initials={getInitials(email.sender.name)} src={email.sender.avatar} size="lg" colorIndex={colorIndex} />
      <div>
        <p className="font-medium">{email.sender.name}</p>
        <p className="text-sm text-muted-foreground">To: {email.recipients.join(', ')}</p>
      </div>
    </div>

    <div className="flex items-center gap-1">
      <time className="text-sm text-muted-foreground mr-2">{formatDateTime(email.timestamp)}</time>
      <IconButton
        icon={Star}
        size="sm"
        onClick={onToggleStar}
        className={email.isStarred ? '[&>svg]:fill-foreground' : ''}
      />
      <IconButton icon={Reply} size="sm" />
      <IconButton icon={Printer} size="sm" />
      <IconButton icon={MoreHorizontal} size="sm" />
    </div>
  </header>
);

const EmailBody = ({ subject, body }: { subject: string; body: string }) => (
  <section>
    <h1 className="text-lg font-semibold mb-4">{subject}</h1>
    <div className="space-y-4 text-foreground/90">
      {body.split('\n\n').map((p, i) => (
        <p key={i} className="leading-relaxed whitespace-pre-wrap">{p}</p>
      ))}
    </div>
  </section>
);

const AttachmentSection = ({ attachments }: { attachments: Email['attachments'] }) => (
  <section className="mt-8 pt-6 border-t border-border">
    <h2 className="text-sm font-medium mb-3 flex items-center gap-2">
      Attachment <Paperclip className="w-4 h-4" />
    </h2>

    <div className="space-y-2">
      {attachments?.map((file) => (
        <div
          key={file.id}
          className="flex items-center gap-3 p-3 bg-accent/50 rounded-lg border border-border group"
        >
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{file.name}</p>
            <p className="text-xs text-muted-foreground">{file.size}</p>
          </div>
          <span className="px-2.5 py-1 bg-card rounded text-xs flex items-center gap-1.5 border border-border">
            <FileText className="w-3.5 h-3.5" />
            PDF
          </span>
          <button className="p-1.5 opacity-0 group-hover:opacity-100 hover:bg-accent rounded transition-all">
            <Download className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      ))}
    </div>
  </section>
);
