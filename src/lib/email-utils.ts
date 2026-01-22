import { Email } from '@/types/email';

// Extract initials from name
export const getInitials = (name: string): string => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
};

export const AVATAR_COLORS = [
    'bg-green-400',
    'bg-blue-400',
    'bg-purple-500',
    'bg-pink-500',
    'bg-orange-400'
];

// Format time for display
export const formatTime = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    }).format(date);
};

// Format full date and time
export const formatDateTime = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    }).format(date);
};

// Email sorting utilities
export const sortEmailsByDate = (emails: Email[], order: 'asc' | 'desc' = 'desc'): Email[] =>
    [...emails].sort((a, b) => {
        const diff = b.timestamp.getTime() - a.timestamp.getTime();
        return order === 'desc' ? diff : -diff;
    });

// Filter emails by search query
export const filterEmails = (emails: Email[], query: string): Email[] => {
    if (!query.trim()) return emails;
    const lowerQuery = query.toLowerCase();
    return emails.filter(email =>
        email.sender.name.toLowerCase().includes(lowerQuery) ||
        email.subject.toLowerCase().includes(lowerQuery) ||
        email.preview.toLowerCase().includes(lowerQuery)
    );
};

// Get unread count
export const getUnreadCount = (emails: Email[]): number =>
    emails.filter(email => !email.isRead).length;
