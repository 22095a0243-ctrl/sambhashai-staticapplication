import { FAQItem } from '../components/FAQAccordion';

export const homeFaqs: FAQItem[] = [
  {
    question: 'What is SambhashAI?',
    answer:
      'SambhashAI is an AI-powered voice automation platform designed for businesses. It enables organizations to automate inbound and outbound phone conversations, handle customer enquiries, schedule appointments, and manage communication workflows from a unified workspace.',
  },
  {
    question: 'What are AI voice agents?',
    answer:
      'AI voice agents are intelligent virtual assistants capable of conducting natural, structured voice conversations over phone calls. They understand caller intent, answer common questions, collect information, and follow business-specific workflows.',
  },
  {
    question: 'How does inbound calling work?',
    answer:
      'When a customer calls your business, SambhashAI answers promptly without hold queues, greets the caller, understands their request, provides accurate information or books appointments, and routes complex cases to your team when needed.',
  },
  {
    question: 'How does outbound calling work?',
    answer:
      'Businesses can configure automated outbound calls for appointment reminders, enquiry follow-ups, payment or renewal notifications, and customer feedback collection—all scheduled within approved calling hours.',
  },
  {
    question: 'Can businesses automate customer enquiries?',
    answer:
      'Yes. SambhashAI can handle routine customer enquiries such as service availability, admission or course details, branch timings, order status, and appointment scheduling while logging structured summaries for your team.',
  },
  {
    question: 'Which industries can use the platform?',
    answer:
      'SambhashAI is built for organizations across Education, Healthcare, Real Estate, Retail, Financial Services, Customer Support, and Travel and Hospitality, as well as growing SMBs and enterprises.',
  },
  {
    question: 'How can I request a demonstration?',
    answer:
      'You can request a personalized product demonstration through our Contact Us page by selecting "Product demonstration" as your enquiry category.',
  },
  {
    question: 'How can I contact support?',
    answer:
      'Visit the Contact Us page and choose "Technical support" or "General enquiry" to reach the SambhashAI team.',
  },
];

export const productFeatures = [
  {
    title: 'AI Voice Agents',
    description:
      'Deploy intelligent voice agents tailored to your business tone, knowledge base, and customer workflows.',
    href: '/ai-voice-agents',
  },
  {
    title: 'Inbound Calling',
    description:
      'Answer incoming customer enquiries, appointment requests, and support calls around the clock without queues.',
    href: '/inbound-calling',
  },
  {
    title: 'Outbound Calling',
    description:
      'Automate appointment confirmations, enquiry follow-ups, and timely customer reminders with natural voice interactions.',
    href: '/outbound-calling',
  },
  {
    title: 'Bulk Calling',
    description:
      'Run structured, scalable outbound campaigns for announcements, renewals, and outreach with responsible controls.',
    href: '/bulk-calling',
  },
  {
    title: 'Smart Call Management',
    description:
      'Track call history, conversation statuses, outcomes, and team handoffs in one organized dashboard.',
    href: '/smart-call-management',
  },
  {
    title: 'Conversation Analytics',
    description:
      'Gain clear visibility into call summaries, customer intent patterns, and workflow completion outcomes.',
    href: '/platform',
  },
  {
    title: 'Automated Follow-ups',
    description:
      'Trigger timely follow-up calls or reminders automatically when an enquiry is missed or an action is pending.',
    href: '/outbound-calling',
  },
  {
    title: 'Business Communication Workflows',
    description:
      'Design repeatable call flows with clear escalation rules, business hours, and structured data capture.',
    href: '/use-cases',
  },
];

export const industriesList = [
  {
    name: 'Education',
    summary: 'Automate admissions enquiries, campus visit scheduling, fee reminders, and student support.',
    workflows: ['Admissions enquiry handling', 'Counselling slot booking', 'Exam & fee notifications'],
  },
  {
    name: 'Healthcare',
    summary: 'Streamline patient appointment booking, diagnostic reminders, and clinic front-desk enquiries.',
    workflows: ['Appointment scheduling & rescheduling', 'Pre-visit instructions', 'Follow-up care reminders'],
  },
  {
    name: 'Real Estate',
    summary: 'Engage property enquiries promptly, qualify buyer preferences, and schedule site visits.',
    workflows: ['Instant lead response', 'Site visit coordination', 'Project update outreach'],
  },
  {
    name: 'Retail',
    summary: 'Handle order status questions, delivery coordination, store enquiries, and feedback calls.',
    workflows: ['Order & delivery updates', 'Store timing & availability', 'Post-purchase feedback'],
  },
  {
    name: 'Financial Services',
    summary: 'Deliver structured payment reminders, KYC document follow-ups, and service desk routing.',
    workflows: ['Due-date & renewal reminders', 'Document checklist follow-up', 'Branch & service enquiries'],
  },
  {
    name: 'Customer Support',
    summary: 'Resolve repetitive support questions quickly and route complex requests to human specialists.',
    workflows: ['First-level enquiry resolution', 'Ticket status updates', 'Warm escalation to agents'],
  },
  {
    name: 'Travel & Hospitality',
    summary: 'Manage booking confirmations, itinerary updates, check-in reminders, and guest assistance.',
    workflows: ['Reservation confirmations', 'Check-in & itinerary reminders', 'Guest concierge enquiries'],
  },
];

export interface ProductPageConfig {
  slug: string;
  badge: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  overviewTitle: string;
  overviewText: string;
  capabilities: { title: string; description: string }[];
  useCases: { title: string; description: string }[];
  faqs: FAQItem[];
}

export const productPagesData: Record<string, ProductPageConfig> = {
  'ai-voice-agents': {
    slug: '/ai-voice-agents',
    badge: 'AI Voice Agents',
    title: 'Intelligent Voice Agents Built for Business Conversations',
    metaTitle: 'AI Voice Agents for Businesses | SambhashAI',
    metaDescription:
      'Deploy natural, business-ready AI voice agents to automate customer support, enquiries, and structured voice workflows.',
    heroDescription:
      'Create responsive AI voice agents that understand caller intent, speak naturally, and execute your business workflows with consistency.',
    overviewTitle: 'Natural voice interaction aligned with your business goals',
    overviewText:
      'SambhashAI voice agents are designed to represent your organization professionally on every call. Configure their tone, approved knowledge, conversation flow, and escalation rules so customers receive clear, helpful answers every time.',
    capabilities: [
      {
        title: 'Context-Aware Conversations',
        description: 'Understands caller questions and responds naturally without rigid keypad menus.',
      },
      {
        title: 'Structured Data Capture',
        description: 'Collects names, preferences, appointment times, and enquiry details accurately.',
      },
      {
        title: 'Multilingual Readiness',
        description: 'Built to support diverse regional and international business communication needs.',
      },
      {
        title: 'Human Handoff Rules',
        description: 'Transfers or flags conversations for your staff whenever specialized assistance is needed.',
      },
    ],
    useCases: [
      {
        title: 'Front-Desk Reception',
        description: 'Greet callers, answer routine questions, and direct enquiries to the right department.',
      },
      {
        title: 'Appointment & Demo Booking',
        description: 'Verify caller availability and schedule consultations directly within your workflow.',
      },
      {
        title: 'Customer Qualification',
        description: 'Gather key requirements from prospective customers before routing to your sales team.',
      },
    ],
    faqs: [
      {
        question: 'Can we customize how the AI voice agent speaks?',
        answer:
          'Yes. You can define your agent’s greeting, tone, approved business information, and conversation boundaries to match your brand.',
      },
      {
        question: 'What happens if a caller asks something outside the agent’s scope?',
        answer:
          'You can configure fallback responses and escalation rules so the call is routed to your team or logged for an immediate callback.',
      },
    ],
  },
  'inbound-calling': {
    slug: '/inbound-calling',
    badge: 'Inbound Calling',
    title: 'Never Miss an Incoming Customer Enquiry',
    metaTitle: 'Inbound AI Calling for Businesses | SambhashAI',
    metaDescription:
      'Automate incoming enquiries, appointment requests, and customer support calls with SambhashAI inbound voice automation.',
    heroDescription:
      'Answer every incoming business call promptly, resolve routine requests, and route high-priority conversations to your team.',
    overviewTitle: 'Consistent, queue-free inbound call handling',
    overviewText:
      'Customers expect quick answers when they call a business. SambhashAI inbound calling eliminates long hold times and missed enquiries by handling common questions, bookings, and support requests automatically.',
    capabilities: [
      {
        title: 'Prompt Call Answering',
        description: 'Greets callers immediately without forcing them through complex IVR trees.',
      },
      {
        title: 'Appointment & Booking Handling',
        description: 'Captures booking requests, reschedules slots, and confirms details clearly.',
      },
      {
        title: 'Enquiry Triage & Routing',
        description: 'Identifies caller intent and routes urgent or specialized requests to the right team.',
      },
      {
        title: 'After-Hours Coverage',
        description: 'Captures enquiries and schedules callbacks even outside standard office hours.',
      },
    ],
    useCases: [
      {
        title: 'Clinic & Hospital Front Desk',
        description: 'Handle doctor availability questions, appointment bookings, and clinic timing enquiries.',
      },
      {
        title: 'Admissions & Counselling Desks',
        description: 'Answer programme enquiries and schedule counselling sessions during peak admission periods.',
      },
      {
        title: 'Customer Service Helplines',
        description: 'Resolve common status and policy questions while logging structured summaries.',
      },
    ],
    faqs: [
      {
        question: 'Can inbound calls be transferred to human staff?',
        answer:
          'Yes. Calls can be escalated or scheduled for follow-up based on caller intent or specific keywords you define.',
      },
      {
        question: 'Does SambhashAI record what happened on each inbound call?',
        answer:
          'Yes. Every interaction appears in your call history with status and conversation summaries for review.',
      },
    ],
  },
  'outbound-calling': {
    slug: '/outbound-calling',
    badge: 'Outbound Calling',
    title: 'Proactive Outbound Calling That Drives Follow-Through',
    metaTitle: 'Outbound AI Calling & Follow-ups | SambhashAI',
    metaDescription:
      'Automate customer follow-ups, appointment reminders, lead engagement, and business notifications with SambhashAI.',
    heroDescription:
      'Reach customers at the right moment with automated reminders, enquiry follow-ups, and service notifications.',
    overviewTitle: 'Reliable outreach without manual dialling overhead',
    overviewText:
      'Sales and operations teams spend hours making repetitive confirmation and follow-up calls. SambhashAI automates routine outbound conversations so your team can focus on high-value customer relationships.',
    capabilities: [
      {
        title: 'Appointment & Event Reminders',
        description: 'Confirm attendance ahead of scheduled visits, consultations, or demonstrations.',
      },
      {
        title: 'Lead Follow-Up Calls',
        description: 'Re-engage inbound enquiries promptly with structured qualification questions.',
      },
      {
        title: 'Service & Renewal Notifications',
        description: 'Deliver clear, polite reminders for renewals, deliveries, or pending actions.',
      },
      {
        title: 'Calling Window Controls',
        description: 'Schedule outbound calls strictly within business-approved hours and retry rules.',
      },
    ],
    useCases: [
      {
        title: 'Real Estate Site Visits',
        description: 'Confirm upcoming property visits and offer easy rescheduling if plans change.',
      },
      {
        title: 'Healthcare Follow-Ups',
        description: 'Remind patients of upcoming check-ups or share post-visit care reminders.',
      },
      {
        title: 'Financial Renewal Reminders',
        description: 'Notify customers politely about upcoming policy or subscription renewals.',
      },
    ],
    faqs: [
      {
        question: 'Can customers reschedule or opt out during an outbound call?',
        answer:
          'Yes. Workflows can support interactive responses like rescheduling, requesting a human callback, or opting out of future reminders.',
      },
      {
        question: 'Can we control when outbound calls are placed?',
        answer:
          'Yes. Calling schedules, time windows, and retry limits are configurable per workflow.',
      },
    ],
  },
  'bulk-calling': {
    slug: '/bulk-calling',
    badge: 'Bulk Calling',
    title: 'Scalable Outbound Campaigns with Responsible Controls',
    metaTitle: 'Bulk AI Calling & Campaign Management | SambhashAI',
    metaDescription:
      'Manage structured bulk calling campaigns for business announcements, reminders, and customer outreach responsibly.',
    heroDescription:
      'Coordinate high-volume customer notifications and outreach campaigns with clear scheduling, pacing, and outcome tracking.',
    overviewTitle: 'Structured campaign execution at business scale',
    overviewText:
      'When your organization needs to notify hundreds or thousands of contacts about schedule changes, events, renewals, or important updates, SambhashAI provides organized campaign management with transparent reporting.',
    capabilities: [
      {
        title: 'Campaign List Management',
        description: 'Organize segmented contact lists with clear campaign objectives and scripts.',
      },
      {
        title: 'Paced Call Execution',
        description: 'Control campaign timing, concurrency windows, and retry schedules.',
      },
      {
        title: 'Responsible Calling Practices',
        description: 'Built around opt-in respect, clear caller identification, and configurable calling hours.',
      },
      {
        title: 'Campaign Outcome Summaries',
        description: 'Review connected, rescheduled, and follow-up-needed outcomes in one view.',
      },
    ],
    useCases: [
      {
        title: 'Educational Announcements',
        description: 'Notify students and parents about admission deadlines, orientation dates, or schedule updates.',
      },
      {
        title: 'Retail & Loyalty Outreach',
        description: 'Share store launch updates, order pickup alerts, or member event invitations.',
      },
      {
        title: 'Service Advisories',
        description: 'Communicate planned maintenance or important account updates to customers.',
      },
    ],
    faqs: [
      {
        question: 'How does SambhashAI support responsible bulk calling?',
        answer:
          'Campaigns support approved calling windows, opt-out handling, clear business identification, and structured contact segmentation.',
      },
      {
        question: 'Can we see which contacts requested a follow-up?',
        answer:
          'Yes. Campaign results categorize responses so your team can follow up with interested or undecided contacts.',
      },
    ],
  },
  'smart-call-management': {
    slug: '/smart-call-management',
    badge: 'Smart Call Management',
    title: 'Complete Visibility Across Every Business Conversation',
    metaTitle: 'Smart Call Management & Analytics | SambhashAI',
    metaDescription:
      'Track call history, conversation statuses, workflow outcomes, and reporting from a unified SambhashAI workspace.',
    heroDescription:
      'Keep every inbound and outbound interaction organized with structured call logs, status tracking, and actionable reporting.',
    overviewTitle: 'Turn voice conversations into structured business records',
    overviewText:
      'Voice automation is only valuable when your team can easily track what happened. SambhashAI organizes call history, conversation outcomes, and follow-up queues so nothing slips through the cracks.',
    capabilities: [
      {
        title: 'Unified Call History',
        description: 'Searchable log of inbound, outbound, and campaign calls with timestamps and status.',
      },
      {
        title: 'Status & Outcome Tracking',
        description: 'Quickly see which calls were resolved, rescheduled, or flagged for team review.',
      },
      {
        title: 'Structured Summaries',
        description: 'Review concise conversation takeaways without listening to every full recording.',
      },
      {
        title: 'Role-Based Access',
        description: 'Manage team visibility and workspace settings with clear administrative controls.',
      },
    ],
    useCases: [
      {
        title: 'Operations Oversight',
        description: 'Monitor daily inbound and outbound workflow completion across departments.',
      },
      {
        title: 'Sales & Support Handoffs',
        description: 'Give teams immediate context on prior AI interactions before they call a customer back.',
      },
      {
        title: 'Quality Review',
        description: 'Identify common customer questions and refine agent scripts over time.',
      },
    ],
    faqs: [
      {
        question: 'Can teams filter call history by agent or status?',
        answer:
          'Yes. Call logs are designed to be filtered by call direction, agent, status, and date range.',
      },
      {
        question: 'Are conversation summaries available after calls?',
        answer:
          'Yes. Structured summaries help teams review key details and next steps quickly.',
      },
    ],
  },
};
