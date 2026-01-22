import { useState, useCallback, useMemo } from 'react';
import { Email } from '@/types/email';
import { mockEmails } from '@/data/mockEmails';

export function useEmailState() {
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(mockEmails[1]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const selectedEmail = useMemo(() => {
    return emails.find(email => email.id === selectedEmailId) || null;
  }, [emails, selectedEmailId]);

  const filteredEmails = useMemo(() => {
    if (!searchQuery.trim()) return emails;
    const query = searchQuery.toLowerCase();
    return emails.filter(email =>
      email.subject.toLowerCase().includes(query) ||
      email.sender.name.toLowerCase().includes(query) ||
      email.preview.toLowerCase().includes(query)
    );
  }, [emails, searchQuery]);

  const selectEmail = useCallback((emailId: string) => {
    setSelectedEmailId(emailId);
    setEmails(prev => prev.map(email =>
      email.id === emailId ? { ...email, isRead: true } : email
    ));
  }, []);

  const toggleStar = useCallback((emailId: string) => {
    setEmails(prev => prev.map(email =>
      email.id === emailId ? { ...email, isStarred: !email.isStarred } : email
    ));
  }, []);

  const deleteEmail = useCallback((emailId: string) => {
    setEmails(prev => prev.filter(email => email.id !== emailId));
    if (selectedEmailId === emailId) {
      setSelectedEmailId(emails[0]?.id || null);
    }
  }, [selectedEmailId, emails]);

  const toggleSidebar = useCallback(() => {
    setIsSidebarCollapsed(prev => !prev);
  }, []);

  const currentEmailIndex = useMemo(() => {
    return filteredEmails.findIndex(email => email.id === selectedEmailId) + 1;
  }, [filteredEmails, selectedEmailId]);

  const totalEmails = filteredEmails.length;

  const navigateEmail = useCallback((direction: 'prev' | 'next') => {
    const currentIndex = filteredEmails.findIndex(email => email.id === selectedEmailId);
    if (direction === 'prev' && currentIndex > 0) {
      selectEmail(filteredEmails[currentIndex - 1].id);
    } else if (direction === 'next' && currentIndex < filteredEmails.length - 1) {
      selectEmail(filteredEmails[currentIndex + 1].id);
    }
  }, [filteredEmails, selectedEmailId, selectEmail]);

  return {
    emails: filteredEmails,
    selectedEmail,
    selectedEmailId,
    searchQuery,
    isSidebarCollapsed,
    currentEmailIndex,
    totalEmails,
    setSearchQuery,
    selectEmail,
    toggleStar,
    deleteEmail,
    toggleSidebar,
    navigateEmail,
  };
}
