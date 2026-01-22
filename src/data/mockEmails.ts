import { Email, NavItem, AppIntegration } from '@/types/email';

export const mockEmails: Email[] = [
  {
    id: '1',
    sender: {
      name: 'Meta Ads System',
      email: 'noreply@meta-ads.com',
    },
    recipients: ['jane@nova.com'],
    subject: 'High Spend Alert – "Flash Sale"',
    preview: 'The campaign "Flash Sale" has spent $1,300 of its $1,000 daily limit. It has been auto-paused until further...',
    body: `Hi team,

I hope this message finds you well and that your campaigns are performing well.

I'm writing to inform you that the "Flash Sale" campaign has exceeded its daily budget. Our system detected an accelerated spend within the initial hours, prompting an auto-pause to prevent overspending. Here's a detailed breakdown:

Daily Budget: $1,000
Actual Spend Today: $1,300 (+30%)
Impressions Served: 45,230
Clicks Generated: 3,128
CTR: 6.9%
CPC: $0.42

The data indicates strong engagement; however, delivery was concentrated between 1:00 AM and 5:00 AM PST, likely due to audience time zone preferences. To optimize performance before relaunching, let's consider these key adjustments:

• Should we modify the delivery schedule to distribute impressions evenly throughout the day, or should we increase the daily budget from $1,000 to $1,500 to capture more opportunities during peak engagement hours?

• Could we refine the targeting audience by excluding specific demographics or interests that predominantly contribute to the early-hour concentration, ensuring a more balanced audience distribution?

Please share your preferred course of action, or let me know if a strategy sync is needed to discuss these adjustments further.

Thanks,
Meta Ads Bot`,
    timestamp: new Date('2024-12-04T11:12:00'),
    isRead: false,
    isStarred: false,
    hasAttachment: true,
    attachments: [
      { id: 'a1', name: 'flash-sale-performance-report.pdf', size: '1.4mb', type: 'pdf' }
    ]
  },
  {
    id: '2',
    sender: {
      name: 'Nova Ads System',
      email: 'noreply@nova-ads.com',
    },
    recipients: ['jane@nova.com'],
    subject: 'Budget Alert – "Black Friday"',
    preview: 'I hope this message finds you well and that your campaigns are performing well. I\'m writing to inform you that the "Black Friday" campaign has exceeded...',
    body: `Hi team,

I hope this message finds you well and that your campaigns are performing well.

I'm writing to inform you that the "Black Friday" campaign has exceeded its daily budget. Our system detected an accelerated spend within the initial hours, prompting an auto-pause to prevent overspending. Here's a detailed breakdown:

Daily Budget: $2,000
Actual Spend Today: $2,400 (+20%)
Impressions Served: 75,230
Clicks Generated: 5,228
CTR: 6.9%
CPC: $0.46

The data indicates strong engagement; however, delivery was concentrated between 1:00 AM and 5:00 AM PST, likely due to audience time zone preferences. To optimize performance before relaunching, let's consider these key adjustments:

• Should we modify the delivery schedule to distribute impressions evenly throughout the day, or should we increase the daily budget from $2,250 to $3,000 to capture more opportunities during peak engagement hours?

• Could we refine the targeting audience by excluding specific demographics or interests that predominantly contribute to the early-hour concentration, ensuring a more balanced audience distribution?

• Would you prefer to implement these changes immediately and reactivate the campaign with updated controls, or should we wait until tomorrow's reset at midnight PST to avoid potential disruptions?

Attached is a comprehensive performance summary PDF containing detailed hourly engagement metrics and audience demographics. Please share your preferred course of action, or let me know if a strategy sync is needed to discuss these adjustments further.

Thanks,
Nova Ads Bot`,
    timestamp: new Date('2024-12-04T11:12:00'),
    isRead: true,
    isStarred: true,
    hasAttachment: true,
    attachments: [
      { id: 'a2', name: 'black-friday-performance-report.pdf', size: '1.4mb', type: 'pdf' }
    ]
  },
  {
    id: '3',
    sender: {
      name: 'Leon – Design Team',
      email: 'leon@company.com',
    },
    recipients: ['jane@nova.com'],
    subject: 'Hero Image for Spring Launch',
    preview: 'The new desktop hero image is attached. Let me know if it\'s aligned with the tone you discussed in the...',
    body: `Hey!

The new desktop hero image is attached. Let me know if it's aligned with the tone you discussed in the creative brief.

I've made a few variations:
- Version A: Warm, sunrise tones
- Version B: Cool, minimalist approach
- Version C: Bold, vibrant colors

Let me know which direction feels right for the Spring Launch campaign.

Best,
Leon`,
    timestamp: new Date('2024-12-04T10:55:00'),
    isRead: true,
    isStarred: false,
    hasAttachment: true,
    attachments: [
      { id: 'a3', name: 'hero-spring-v1.png', size: '2.3mb', type: 'image' }
    ]
  },
  {
    id: '4',
    sender: {
      name: 'Jane Doe',
      email: 'jane.doe@company.com',
    },
    recipients: ['team@nova.com'],
    subject: 'Ready for Review – "Q4 Growth"',
    preview: 'I\'ve uploaded the last batch of assets and checked ad copy. Please confirm so we can move it to scheduled...',
    body: `Hi team,

I've uploaded the last batch of assets and checked ad copy. Please confirm so we can move it to scheduled deployment.

Checklist:
✅ All creative assets uploaded
✅ Ad copy reviewed and approved
✅ Targeting parameters set
⏳ Awaiting final budget approval

Please review and let me know if we're good to go!

Thanks,
Jane`,
    timestamp: new Date('2024-12-04T10:30:00'),
    isRead: true,
    isStarred: false,
    hasAttachment: true,
  },
  {
    id: '5',
    sender: {
      name: 'Discord Integration',
      email: 'notifications@discord.com',
    },
    recipients: ['jane@nova.com'],
    subject: 'Mention in #creative-feedback',
    preview: '"@you Could we consider retargeting users who viewed the product page but didn\'t add to cart?"',
    body: `You were mentioned in #creative-feedback:

@you Could we consider retargeting users who viewed the product page but didn't add to cart?

— Posted by @marketing-lead

Click here to view the full conversation in Discord.`,
    timestamp: new Date('2024-12-04T10:15:00'),
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '6',
    sender: {
      name: 'Ali – Sales Team',
      email: 'ali@company.com',
    },
    recipients: ['jane@nova.com'],
    subject: 'Feedback from client on Ad Copy',
    preview: 'Client suggests using stronger language in the ad copy. "Shop Now" performed better in their past campai...',
    body: `Hey,

Just got off a call with the client. They have some feedback on the ad copy:

1. They suggest using stronger CTAs - "Shop Now" performed 23% better than "Learn More" in their past campaigns
2. They'd like to see more urgency in the messaging
3. The headline could be more benefit-focused

Let me know if you need me to hop on a call to discuss further.

Best,
Ali`,
    timestamp: new Date('2024-12-04T10:00:00'),
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
  {
    id: '7',
    sender: {
      name: 'Jira',
      email: 'notifications@jira.com',
    },
    recipients: ['jane@nova.com'],
    subject: 'TASK-234 moved to In Progress',
    preview: 'Sarah moved "Update landing page hero section" to In Progress. View task details...',
    body: `TASK-234 has been updated.

Status: To Do → In Progress
Assignee: Sarah
Priority: High

Task: Update landing page hero section

View in Jira`,
    timestamp: new Date('2024-12-04T09:55:00'),
    isRead: true,
    isStarred: false,
    hasAttachment: false,
  },
];

export const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview', href: '/overview' },
  { id: 'messages', label: 'Messages', href: '/', badge: 14 },
  { id: 'vacation', label: 'Vacation', href: '/vacation' },
  { id: 'tasks', label: 'Tasks', href: '/tasks' },
  { id: 'staff', label: 'Staff', href: '/staff' },
  { id: 'apps', label: 'Apps', href: '/apps' },
  { id: 'perks', label: 'Perks', href: '/perks' },
  { id: 'files', label: 'Files', href: '/files' },
];

export const appIntegrations: AppIntegration[] = [
  { id: 'teams', name: 'Teams Meeting App', color: '#6B7280' },
  { id: 'gchat', name: 'Gchat', color: '#9CA3AF' },
  { id: 'evernote', name: 'Evernote', color: '#D1D5DB' },
];
