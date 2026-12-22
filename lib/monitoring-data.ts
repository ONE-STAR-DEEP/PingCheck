import type { LucideIcon } from 'lucide-react'
import {
  Bell,
  Briefcase,
  ChartNoAxesColumn,
  CircleAlert,
  CodeXml,
  FolderKanban,
  Gauge,
  Globe,
  History,
  Layers,
  Rocket,
  ShieldCheck,
  Terminal,
  TriangleAlert,
  Users,
  Zap,
} from 'lucide-react'

export type Status = 'operational' | 'degraded' | 'down'

/* -------------------------------------------------------------------------- */
/*  Deterministic sample monitoring data                                      */
/* -------------------------------------------------------------------------- */

function createRng(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

function buildHistory(
  seed: number,
  tail: Status[] = [],
  length = 24,
): Status[] {
  const rng = createRng(seed)
  const ticks: Status[] = Array.from({ length }, () =>
    rng() > 0.93 ? 'degraded' : 'operational',
  )
  tail.forEach((status, index) => {
    ticks[ticks.length - tail.length + index] = status
  })
  return ticks
}

export interface Monitor {
  id: string
  name: string
  endpoint: string
  status: Status
  responseTime: number
  uptime: string
  lastCheckedSeconds: number
  history: Status[]
}

const OPERATIONAL: Status[] = ['operational']

export const monitors: Monitor[] = [
  {
    id: 'production-api',
    name: 'Production API',
    endpoint: 'api.example.com/health',
    status: 'operational',
    responseTime: 142,
    uptime: '99.99%',
    lastCheckedSeconds: 8,
    history: buildHistory(11, [...OPERATIONAL, 'degraded', ...OPERATIONAL]),
  },
  {
    id: 'customer-portal',
    name: 'Customer Portal',
    endpoint: 'portal.example.com',
    status: 'operational',
    responseTime: 186,
    uptime: '99.98%',
    lastCheckedSeconds: 12,
    history: buildHistory(29, [...OPERATIONAL, ...OPERATIONAL]),
  },
  {
    id: 'payment-gateway',
    name: 'Payment Gateway',
    endpoint: 'api.example.com/payments',
    status: 'down',
    responseTime: 0,
    uptime: '95.42%',
    lastCheckedSeconds: 3,
    history: buildHistory(47, [
      'operational',
      'operational',
      'degraded',
      'degraded',
      'operational',
      'down',
      'down',
    ]),
  },
  {
    id: 'admin-dashboard',
    name: 'Admin Dashboard',
    endpoint: 'admin.example.com',
    status: 'operational',
    responseTime: 203,
    uptime: '99.97%',
    lastCheckedSeconds: 15,
    history: buildHistory(63, [...OPERATIONAL, ...OPERATIONAL]),
  },
  {
    id: 'authentication-api',
    name: 'Authentication API',
    endpoint: 'auth.example.com/token',
    status: 'degraded',
    responseTime: 890,
    uptime: '98.71%',
    lastCheckedSeconds: 6,
    history: buildHistory(88, [
      'operational',
      'operational',
      'degraded',
      'degraded',
      'degraded',
      'degraded',
    ]),
  },
]

export const heroUptimeTicks: Status[] = buildHistory(
  21,
  [
    'operational',
    'operational',
    'operational',
    'operational',
    'degraded',
    'operational',
    'operational',
    'operational',
    'down',
    'down',
  ],
  40,
)

export interface ResponsePoint {
  label: string
  response: number
  incident?: boolean
}

export type RangeKey = '24h' | '7d' | '30d'

export interface RangeSummary {
  series: ResponsePoint[]
  uptime: string
  incidents: number
  intervalSeconds: number
}

function buildSeries(
  seed: number,
  labels: string[],
  baseline: number,
  jitter: number,
  overrides: Record<number, number>,
): ResponsePoint[] {
  const rng = createRng(seed)
  return labels.map((label, index) => {
    const override = overrides[index]
    if (override !== undefined) {
      return { label, response: override, incident: true }
    }
    const noise = Math.round((rng() - 0.5) * 2 * jitter)
    return { label, response: Math.max(70, baseline + noise) }
  })
}

const hourlyLabels = Array.from(
  { length: 24 },
  (_, index) => `${String(index).padStart(2, '0')}:00`,
)

const dayLabels = [
  'Dec 16',
  'Dec 17',
  'Dec 18',
  'Dec 19',
  'Dec 20',
  'Dec 21',
  'Dec 22',
]

const sixHourLabels = dayLabels.flatMap((day) =>
  ['00:00', '06:00', '12:00', '18:00'].map((time) => `${day}, ${time}`),
)

const monthDayLabels = [
  ...Array.from({ length: 8 }, (_, index) => `Nov ${23 + index}`),
  ...Array.from({ length: 22 }, (_, index) => `Dec ${1 + index}`),
]

export const rangeSummaries: Record<RangeKey, RangeSummary> = {
  '24h': {
    uptime: '99.92%',
    incidents: 1,
    intervalSeconds: 60,
    series: buildSeries(5, hourlyLabels, 134, 14, {
      9: 228,
      10: 890,
      11: 412,
      12: 241,
    }),
  },
  '7d': {
    uptime: '99.97%',
    incidents: 1,
    intervalSeconds: 60,
    series: buildSeries(17, sixHourLabels, 167, 14, {
      13: 420,
      14: 268,
      23: 236,
    }),
  },
  '30d': {
    uptime: '99.98%',
    incidents: 3,
    intervalSeconds: 60,
    series: buildSeries(31, monthDayLabels, 148, 15, {
      6: 296,
      15: 322,
      29: 890,
    }),
  },
}

export interface UptimeDay {
  day: string
  uptime: number
  status: Status
}

const uptimeOverrides: Record<string, { uptime: number; status: Status }> = {
  'Nov 29': { uptime: 99.9, status: 'degraded' },
  'Dec 8': { uptime: 99.8, status: 'degraded' },
  'Dec 22': { uptime: 99.57, status: 'down' },
}

export const uptimeDays: UptimeDay[] = monthDayLabels.map((day) => ({
  day,
  ...(uptimeOverrides[day] ?? { uptime: 100, status: 'operational' as Status }),
}))

/* -------------------------------------------------------------------------- */
/*  Marketing content                                                         */
/* -------------------------------------------------------------------------- */

export interface IconCard {
  icon: LucideIcon
  title: string
  description: string
}

export const problems: IconCard[] = [
  {
    icon: TriangleAlert,
    title: 'Unexpected downtime',
    description:
      'Your application or API stops responding, and you don’t know until someone reports it.',
  },
  {
    icon: Rocket,
    title: 'Deployment failures',
    description:
      'A deployment finishes, but the application never actually starts because of a configuration error or overlooked server logs.',
  },
  {
    icon: Users,
    title: 'No dedicated DevOps team',
    description:
      'Independent developers and small teams often handle development, deployments, infrastructure and production support themselves.',
  },
]

export const features: IconCard[] = [
  {
    icon: Globe,
    title: 'Website monitoring',
    description:
      'Continuously check website availability using HTTP and HTTPS requests.',
  },
  {
    icon: CodeXml,
    title: 'API monitoring',
    description:
      'Monitor endpoints, response codes, response times and expected response conditions.',
  },
  {
    icon: Bell,
    title: 'Instant notifications',
    description:
      'Receive alerts when services become unavailable or recover.',
  },
  {
    icon: Gauge,
    title: 'Performance tracking',
    description:
      'Understand response-time trends and identify degraded performance.',
  },
  {
    icon: ShieldCheck,
    title: 'SSL monitoring',
    description:
      'Track SSL certificate expiration and identify potential certificate issues.',
  },
  {
    icon: History,
    title: 'Incident management',
    description:
      'Track downtime incidents, recovery events and historical availability.',
  },
  {
    icon: FolderKanban,
    title: 'Client organization',
    description:
      'Group monitors by project, client or application.',
  },
  {
    icon: ChartNoAxesColumn,
    title: 'Uptime analytics',
    description:
      'View uptime percentages, historical performance and service reliability.',
  },
]

export interface Step {
  number: string
  title: string
  description: string
}

export const steps: Step[] = [
  {
    number: '01',
    title: 'Add your monitor',
    description: 'Enter a website URL or API endpoint.',
  },
  {
    number: '02',
    title: 'We check it',
    description:
      'Monitoring workers periodically send requests and evaluate responses.',
  },
  {
    number: '03',
    title: 'Detect an issue',
    description: 'Failures and abnormal response times are identified.',
  },
  {
    number: '04',
    title: 'Get notified',
    description:
      'Receive an alert and investigate before users or clients report the problem.',
  },
]

export const audiences: IconCard[] = [
  {
    icon: Terminal,
    title: 'Independent developers',
    description:
      'Monitor your personal projects and production deployments without needing a dedicated operations team.',
  },
  {
    icon: Briefcase,
    title: 'Freelancers and agencies',
    description:
      'Manage multiple client websites and APIs from one centralized dashboard.',
  },
  {
    icon: Users,
    title: 'Small engineering teams',
    description:
      'Get early visibility into service failures and reduce the time spent discovering production issues.',
  },
]

export const principles: IconCard[] = [
  {
    icon: Zap,
    title: 'Proactive',
    description: 'Detect issues before someone reports them.',
  },
  {
    icon: CircleAlert,
    title: 'Actionable',
    description: 'Understand what failed and when.',
  },
  {
    icon: Layers,
    title: 'Centralized',
    description: 'Keep all your monitored services in one place.',
  },
]

export interface PricingTier {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  popular?: boolean
}

export const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'For a side project or a first deployment.',
    features: [
      '5 monitors',
      '5-minute checks',
      'Basic uptime history',
      'Email alerts',
    ],
    cta: 'Start free',
  },
  {
    name: 'Developer',
    price: '$12',
    period: 'per month',
    description: 'For production apps that need faster detection.',
    features: [
      '50 monitors',
      '1-minute checks',
      'API monitoring',
      'Incident history',
      'Email notifications',
    ],
    cta: 'Start with Developer',
    popular: true,
  },
  {
    name: 'Agency',
    price: '$39',
    period: 'per month',
    description: 'For teams running sites and APIs for multiple clients.',
    features: [
      '200 monitors',
      'Client grouping',
      'Team access',
      'Advanced analytics',
      'Priority notifications',
    ],
    cta: 'Start with Agency',
  },
]

export interface Faq {
  id: string
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    id: 'what-is-uptime-monitoring',
    question: 'What is uptime monitoring?',
    answer:
      'Uptime monitoring means automatically requesting a website or API on a schedule and recording whether it responds correctly and how quickly. Instead of waiting for a user to report a problem, you get a history of availability and an alert when a check fails.',
  },
  {
    id: 'how-the-process-works',
    question: 'How does the monitoring process work?',
    answer:
      'You add a URL or endpoint. On each interval, a monitoring worker sends an HTTP request, measures the response time and records the status code. Consecutive failed checks open an incident and trigger a notification; the next successful check marks it resolved.',
  },
  {
    id: 'api-monitoring',
    question: 'Can I monitor APIs as well as websites?',
    answer:
      'Yes. API monitors work like website monitors but can also assert on expected conditions — a status code, a response-time threshold or specific content in the response body, such as a JSON field or health-check string.',
  },
  {
    id: 'check-frequency',
    question: 'How frequently are websites checked?',
    answer:
      'The interval depends on your plan: every 5 minutes on the Free plan and every 1 minute on paid plans. A shorter interval means faster detection, at the cost of more requests sent to your service.',
  },
  {
    id: 'notifications',
    question: 'Will I receive notifications when a service goes down?',
    answer:
      'Yes. You receive an alert when a monitor becomes down or degraded, and another when it recovers. Each notification includes the endpoint, status, detection time and response time so you can decide how urgently to act.',
  },
  {
    id: 'multiple-clients',
    question: 'Can I monitor multiple client websites?',
    answer:
      'Yes. Monitors can be grouped by project, client or application, so every site you manage appears in one dashboard. You can filter to a single client when something fails, or scan the whole list at a glance.',
  },
  {
    id: 'installation',
    question: 'Does monitoring require installing anything on my server?',
    answer:
      'No agent or package is required. Monitoring is external: our workers make standard HTTP and HTTPS requests to your public URLs from outside your infrastructure. Private services just need a reachable health endpoint to be checked.',
  },
  {
    id: 'frameworks',
    question:
      'Can I use this for applications built with PHP, Laravel, Node.js or Next.js?',
    answer:
      'Yes. Monitoring is language and framework agnostic because it watches the HTTP layer. Any application that answers requests — Laravel, Node.js, Next.js, Rails, Django or a static site behind a CDN — can be monitored the same way.',
  },
]

export type FooterInfoTopic = 'changelog' | 'privacy' | 'terms'

export interface FooterLink {
  label: string
  href?: string
  info?: FooterInfoTopic
  external?: boolean
}

export const footerColumns: { title: string; links: FooterLink[] }[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Documentation', href: '#resources' },
      { label: 'Changelog', info: 'changelog' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Getting started', href: '#how-it-works' },
      { label: 'API documentation', href: '#features' },
      { label: 'Status page', href: '#product' },
      { label: 'Support', href: '#faq' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#philosophy' },
      { label: 'Contact', href: '#get-started' },
      { label: 'GitHub', href: 'https://github.com', external: true },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', info: 'privacy' },
      { label: 'Terms', info: 'terms' },
    ],
  },
]
