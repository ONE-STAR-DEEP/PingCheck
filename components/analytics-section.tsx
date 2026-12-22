'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import { Section, SectionHeading } from '@/components/section-heading'
import { StatusDot, statusBarClass } from '@/components/status-dot'
import {
  rangeSummaries,
  uptimeDays,
  type RangeKey,
} from '@/lib/monitoring-data'
import { cn } from '@/lib/utils'

const ranges: { key: RangeKey; label: string }[] = [
  { key: '24h', label: '24 hours' },
  { key: '7d', label: '7 days' },
  { key: '30d', label: '30 days' },
]

const statCellBorders = [
  '',
  'border-l border-border',
  'border-t border-l border-border md:border-t-0 md:border-l',
  'border-t border-l border-border md:border-t-0',
]

const axisTick = {
  fill: 'var(--subtle)',
  fontSize: 10,
  fontFamily: 'var(--font-geist-mono), monospace',
}

function getTicks(
  range: RangeKey,
  series: { label: string }[],
  narrow: boolean,
) {
  const last = series.length - 1
  if (range === '24h') {
    const step = narrow ? 6 : 4
    return series
      .filter((_, index) => index % step === 0)
      .map((point) => point.label)
  }
  if (range === '7d') {
    const step = narrow ? 8 : 4
    return series
      .filter((_, index) => index % step === 0)
      .map((point) => point.label)
  }
  const step = narrow ? 10 : 5
  return series
    .filter((_, index) => index % step === 0 || index === last)
    .map((point) => point.label)
}

function useIsNarrow() {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 520px)')
    const update = () => setNarrow(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return narrow
}

function formatTick(value: string, range: RangeKey) {
  if (range === '7d') return value.slice(0, 6)
  return value
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: ReadonlyArray<{ value?: number | string }>
  label?: string | number
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-md border border-border bg-elevated px-3 py-2 shadow-xl shadow-black/60">
      <p className="font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className="mt-1 font-mono text-sm tabular-nums text-foreground">
        {payload[0].value} ms
      </p>
    </div>
  )
}

function uptimeBarHeight(status: string) {
  if (status === 'down') return '52%'
  if (status === 'degraded') return '78%'
  return '100%'
}

export function AnalyticsSection() {
  const [range, setRange] = useState<RangeKey>('30d')
  const narrow = useIsNarrow()
  const summary = rangeSummaries[range]

  const averageResponse = useMemo(() => {
    const total = summary.series.reduce(
      (sum, point) => sum + point.response,
      0,
    )
    return Math.round(total / summary.series.length)
  }, [summary])

  const stats = [
    { label: 'Uptime', value: summary.uptime, hint: 'vs. last period' },
    {
      label: 'Avg response',
      value: String(averageResponse),
      unit: 'ms',
      hint: 'across all checks',
    },
    {
      label: 'Total incidents',
      value: String(summary.incidents),
      hint: 'in selected range',
    },
    {
      label: 'Check interval',
      value: String(summary.intervalSeconds),
      unit: 's',
      hint: 'per monitor',
    },
  ]

  return (
    <Section id="product">
      <SectionHeading
        align="center"
        eyebrow="Platform"
        title="See the health of your applications at a glance."
        description="Availability, response time and incident history for every monitor, on one screen — with no log files to grep."
      />

      <div className="mt-12 overflow-hidden rounded-xl border border-border bg-card shadow-[0_32px_120px_-56px_rgba(237,237,237,0.2)]">
        {/* Panel header */}
        <div className="flex flex-col gap-3 border-b border-border bg-surface px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <StatusDot status="operational" pulse />
            <span className="truncate text-sm font-medium text-foreground">
              Production API
            </span>
            <span className="hidden truncate font-mono text-[11px] text-subtle sm:inline">
              api.example.com/health
            </span>
          </div>

          <div
            role="group"
            aria-label="Time range"
            className="inline-flex w-fit shrink-0 rounded-md border border-border bg-card p-0.5"
          >
            {ranges.map((option) => {
              const isActive = option.key === range
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setRange(option.key)}
                  className={cn(
                    'rounded-[5px] px-2.5 py-1 text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60',
                    isActive
                      ? 'bg-elevated text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 border-b border-border md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn('px-4 py-4 sm:px-5 sm:py-5', statCellBorders[index])}
            >
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                {stat.label}
              </p>
              <p className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                  {stat.value}
                </span>
                {stat.unit ? (
                  <span className="text-xs text-muted-foreground">
                    {stat.unit}
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-[11px] text-subtle">{stat.hint}</p>
            </div>
          ))}
        </div>

        {/* Response-time chart */}
        <div className="px-4 pt-5 pb-3 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xs font-medium text-foreground">
              Response time
            </h3>
            <span className="font-mono text-[10px] tracking-[0.1em] text-subtle uppercase">
              milliseconds · {ranges.find((r) => r.key === range)?.label}
            </span>
          </div>
          <p className="sr-only">
            {`Response time for Production API over the last ${ranges.find((r) => r.key === range)?.label}: averaging ${averageResponse} milliseconds, with spikes during recorded incidents.`}
          </p>
          <div className="mt-4 h-[240px] w-full sm:h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={summary.series}
                margin={{ top: 8, right: 22, left: -10, bottom: 0 }}
                accessibilityLayer
              >
                <defs>
                  <linearGradient
                    id="response-area"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor="var(--status-info)"
                      stopOpacity={0.26}
                    />
                    <stop
                      offset="100%"
                      stopColor="var(--status-info)"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  ticks={getTicks(range, summary.series, narrow)}
                  tickLine={false}
                  axisLine={false}
                  tick={axisTick}
                  tickMargin={10}
                  interval={0}
                  tickFormatter={(value: string) => formatTick(value, range)}
                />
                <YAxis
                  width={48}
                  tickLine={false}
                  axisLine={false}
                  tick={axisTick}
                  tickMargin={6}
                  domain={[0, 'auto']}
                  tickFormatter={(value: number) => `${value}`}
                />
                <Tooltip
                  content={<ChartTooltip />}
                  cursor={{ stroke: 'var(--border)', strokeWidth: 1 }}
                  allowEscapeViewBox={{ x: false, y: false }}
                />
                <Area
                  type="monotone"
                  dataKey="response"
                  stroke="var(--status-info)"
                  strokeWidth={1.5}
                  fill="url(#response-area)"
                  activeDot={{
                    r: 3.5,
                    fill: 'var(--foreground)',
                    stroke: 'var(--background)',
                    strokeWidth: 2,
                  }}
                  animationDuration={500}
                  animationEasing="ease-out"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 30-day uptime history */}
        <div className="border-t border-border px-4 py-5 sm:px-5">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <div className="flex items-baseline gap-2">
              <h3 className="text-xs font-medium text-foreground">
                Uptime history
              </h3>
              <span className="font-mono text-[10px] tracking-[0.1em] text-subtle uppercase">
                last 30 days
              </span>
            </div>
            <ul className="flex items-center gap-4 text-[11px] text-muted-foreground">
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-status-operational"
                />
                Operational
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-status-degraded"
                />
                Degraded
              </li>
              <li className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-status-down"
                />
                Downtime
              </li>
            </ul>
          </div>

          <div
            className="mt-4 flex h-12 items-end gap-1"
            role="img"
            aria-label="Daily uptime for the last 30 days: 27 days fully operational, two degraded days on November 29 and December 8, and a brief outage today, December 22."
          >
            {uptimeDays.map((day) => (
              <span
                key={day.day}
                title={`${day.day} — ${day.uptime.toFixed(2)}% uptime`}
                style={{ height: uptimeBarHeight(day.status) }}
                className={cn(
                  'min-w-0 flex-1 rounded-[2px] transition-opacity duration-150 hover:opacity-75',
                  statusBarClass(day.status),
                  day.status === 'operational' && 'opacity-65',
                )}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-subtle">
            <span>Nov 23</span>
            <span>Dec 8</span>
            <span>Dec 22</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 font-mono text-[10px] tracking-[0.08em] text-subtle uppercase sm:px-5">
          <span>Sample data · timestamps in UTC</span>
          <span className="hidden sm:inline">Updated just now</span>
        </div>
      </div>
    </Section>
  )
}
