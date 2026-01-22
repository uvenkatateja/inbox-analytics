import { useState } from 'react';
import { AppSidebar } from '@/components/layout/AppSidebar';
import { TopHeader } from '@/components/layout/TopHeader';
import { MessageList } from '@/components/features/MessageList';
import { EmailViewer } from '@/components/features/EmailViewer';
import { useEmailState } from '@/hooks/useEmailState';
import { useMobileView } from '@/hooks/useMobileView';

const Index = () => {
  const {
    emails,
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
  } = useEmailState();

  const { isMobile, isTablet } = useMobileView();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [mobileView, setMobileView] = useState<'list' | 'detail'>('list');

  const handleSelectEmail = (id: string) => {
    selectEmail(id);
    if (isMobile || isTablet) setMobileView('detail');
  };

  return (
    <div className="h-screen flex bg-background overflow-hidden">
      {/* Sidebar */}
      <AppSidebar
        isCollapsed={isSidebarCollapsed}
        activeNavId="messages"
        onToggle={toggleSidebar}
        onNavSelect={() => { }}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <TopHeader
          title="Messages"
          subtitle="All your campaign updates, messages, and alerts in one place."
          onMenuClick={() => setIsMobileSidebarOpen(true)}
        />

        {/* Content Area - Two Panel Layout */}
        <main className="flex-1 flex gap-4 p-4 overflow-hidden">
          {/* Message List Panel */}
          <MessageList
            emails={emails}
            selectedEmailId={selectedEmailId}
            searchQuery={searchQuery}
            currentIndex={currentEmailIndex}
            totalEmails={totalEmails}
            onSearchChange={setSearchQuery}
            onSelectEmail={handleSelectEmail}
            showOnMobile={mobileView === 'list'}
          />

          {/* Email Viewer Panel */}
          <EmailViewer
            email={selectedEmail}
            currentIndex={currentEmailIndex}
            totalEmails={totalEmails}
            onToggleStar={toggleStar}
            onDelete={deleteEmail}
            onNavigate={navigateEmail}
            onBack={() => setMobileView('list')}
            showOnMobile={mobileView === 'detail'}
            colorIndex={currentEmailIndex - 1}
          />
        </main>
      </div>
    </div>
  );
};

export default Index;
