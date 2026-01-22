export interface EmailAttachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'image' | 'document' | 'spreadsheet' | 'other';
}

export interface Email {
  id: string;
  sender: {
    name: string;
    email: string;
    avatar?: string;
    isVerified?: boolean;
  };
  recipients: string[];
  subject: string;
  preview: string;
  body: string;
  timestamp: Date;
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
  attachments?: EmailAttachment[];
  category?: 'primary' | 'social' | 'promotions' | 'updates';
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  badge?: number;
}

export interface AppIntegration {
  id: string;
  name: string;
  color: string;
  icon?: string;
}
