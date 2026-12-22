'use client'

import { useEffect, useState } from 'react'
import { Check, RefreshCw } from 'lucide-react'

import { LogoMark } from '@/components/logo'
import {
  StatusBadge,
  StatusDot,
  statusBarClass,
} from '@/components/status-dot'
import { Button } from '@/components/ui/button'
import {
  heroUptimeTicks,
  monitors,
  type Monitor,
  type Status,
} from '@/lib/monitoring-data'
import { cn } from '@/lib/utils'

const summary = [
  { label: 'Total monitors', value: '28', hint: 'across 4 projects' },
  {
    label: 'Operational',
    value: '26',
    hint: '1 degraded',
    dot: 'operational' as Status,
  },
  { label: 'Down', value: '2', hint: 'active incidents', dot: 'down' as Status },
  { label: 'Avg response', value: '184', unit: 'ms', hint: 'p95 · 412 ms' },
]

const summaryCellBorders = [
  '',
  'border-l border-border',
  'border-t border-l border-border md:border-t-0 md:border-l',
  'border-t border-l border-border md:border-t-0',
]

function formatChecked(seconds: number) {
  if (seconds < 60) return `${seconds}s ago`
  return `${Math.floor(seconds / 60)}m ago`
}

function responseClass(monitor: Monitor) {
  if (monitor.status === 'down') return 'text-status-down'
  if (monitor.status === 'degraded') return 'text-status-degraded'
  return 'text-foreground'
}

function HistoryTicks({ monitor }: { monitor: Monitor }) {
  return (
    <div className="flex items-center gap-[3px]" aria-hidden="true">
      {monitor.history.map((status, index) => (
        <span
          key={index}
          className={cn(
            'h-4 w-[3px] rounded-full',
            statusBarClass(status),
            status === 'operational' && 'opacity-70',
          )}
        />
      ))}
    </div>
  )
}

export function DashboardPreview() {
  const [elapsed, setElapsed] = useState(0)
  const [acknowledged, setAcknowledged] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_32px_120px_-48px_rgba(237,237,237,0.22)]">
        {/* Window bar */}
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-2.5 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <LogoMark className="size-5 rounded-[5px]" />
            <span className="text-xs font-medium text-foreground">PingCheck</span>
            <span className="text-xs text-subtle">/</span>
            <span className="truncate text-xs text-muted-foreground">
              Production overview
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted-foreground sm:inline-flex">
              <RefreshCw className="size-3" aria-hidden="true" />
              Auto-refresh · 60s
            </span>
            <StatusBadge status="down" label="2 down" />
          </div>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 border-b border-border md:grid-cols-4">
          {summary.map((item, index) => (
            <div
              key={item.label}
              className={cn('px-4 py-4 sm:px-5 sm:py-5', summaryCellBorders[index])}
            >
              <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                {item.label}
              </p>
              <p className="mt-2 flex items-baseline gap-1.5">
                {item.dot ? (
                  <StatusDot
                    status={item.dot}
                    pulse={item.dot === 'down'}
                    className="mr-0.5 translate-y-[-0.35rem]"
                  />
                ) : null}
                <span className="text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                  {item.value}
                </span>
                {item.unit ? (
                  <span className="text-xs text-muted-foreground">
                    {item.unit}
                  </span>
                ) : null}
              </p>
              <p className="mt-1 text-[11px] text-subtle">{item.hint}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Monitors table */}
          <div className="min-w-0">
            <div className="flex items-center justify-between px-4 pt-4 pb-2 sm:px-5">
              <h3 className="text-xs font-medium text-foreground">
                Monitors
              </h3>
              <span className="hidden font-mono text-[10px] tracking-[0.12em] text-subtle uppercase sm:inline">
                24h history
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <caption className="sr-only">
                  Current status of five monitored services with response times
                  and recent check history
                </caption>
                <thead>
                  <tr className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                    <th
                      scope="col"
                      className="px-3 py-2 font-medium sm:px-5"
                    >
                      Service
                    </th>
                    <th scope="col" className="px-2 py-2 font-medium">
                      Status
                    </th>
                    <th
                      scope="col"
                      className="hidden px-2 py-2 font-medium sm:table-cell"
                    >
                      Response
                    </th>
                    <th
                      scope="col"
                      className="hidden px-2 py-2 font-medium md:table-cell"
                    >
                      History
                    </th>
                    <th
                      scope="col"
                      className="hidden px-2 py-2 pr-3 font-medium sm:table-cell sm:pr-5"
                    >
                      Checked
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {monitors.map((monitor) => (
                    <tr
                      key={monitor.id}
                      className={cn(
                        'border-t border-border/70 transition-colors hover:bg-elevated/50',
                        monitor.status === 'down' && 'bg-status-down/5',
                      )}
                    >
                      <th scope="row" className="px-3 py-3 sm:px-5">
                        <span className="block text-[13px] font-medium text-foreground">
                          {monitor.name}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] text-subtle">
                          {monitor.endpoint}
                        </span>
                        <span
                          className={cn(
                            'mt-1 block font-mono text-[11px] tabular-nums sm:hidden',
                            responseClass(monitor),
                          )}
                        >
                          {monitor.responseTime} ms
                        </span>
                      </th>
                      <td className="px-2 py-3 pr-3 whitespace-nowrap">
                        <StatusBadge status={monitor.status} />
                      </td>
                      <td
                        className={cn(
                          'hidden px-2 py-3 font-mono text-xs tabular-nums whitespace-nowrap sm:table-cell',
                          responseClass(monitor),
                        )}
                      >
                        {monitor.responseTime} ms
                      </td>
                      <td className="hidden px-2 py-3 md:table-cell">
                        <HistoryTicks monitor={monitor} />
                      </td>
                      <td className="hidden px-2 py-3 pr-3 font-mono text-[11px] whitespace-nowrap text-subtle sm:table-cell sm:pr-5">
                        {formatChecked(monitor.lastCheckedSeconds + elapsed)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 font-mono text-[10px] tracking-[0.08em] text-subtle uppercase sm:px-5">
              <span>12 regions · 60s interval</span>
              <span className="hidden sm:inline">Uptime 99.98%</span>
            </div>
          </div>

          {/* Incident + uptime panel */}
          <div className="flex flex-col gap-4 border-t border-border p-4 sm:p-5 lg:border-t-0 lg:border-l">
            <div className="rounded-lg border border-status-down/30 bg-status-down/5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.16em] text-status-down uppercase">
                  <StatusDot status="down" pulse />
                  Critical incident
                </span>
                <span className="font-mono text-[10px] text-subtle">
                  10:42:18
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-foreground">
                Payment Gateway is down.
              </p>
              <p className="mt-1 font-mono text-[11px] break-all text-muted-foreground">
                api.example.com/payments
              </p>
              <dl className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <dt className="text-[11px] text-subtle">Status</dt>
                  <dd className="mt-0.5 font-mono text-xs text-foreground">
                    HTTP 503
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-subtle">Response</dt>
                  <dd className="mt-0.5 font-mono text-xs text-status-down">
                    Timeout
                  </dd>
                </div>
              </dl>
              <div
                className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2"
                aria-live="polite"
              >
                {acknowledged ? (
                  <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-status-operational/30 bg-status-operational/10 px-2.5 text-xs font-medium text-status-operational">
                    <Check className="size-3.5" aria-hidden="true" />
                    Acknowledged
                  </span>
                ) : (
                  <Button
                    size="sm"
                    className="h-7 px-3 text-xs"
                    onClick={() => setAcknowledged(true)}
                  >
                    Acknowledge
                  </Button>
                )}
                <span className="text-[11px] text-subtle">
                  {acknowledged
                    ? 'Marked as being investigated'
                    : 'Escalates after 2 failed checks'}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-surface p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                  Uptime · 24h
                </span>
                <span className="font-mono text-xs tabular-nums text-status-operational">
                  99.98%
                </span>
              </div>
              <div
                className="mt-3 flex h-6 items-end gap-[3px]"
                role="img"
                aria-label="Overall uptime history for the last 24 hours: mostly operational, with one degraded window and a brief outage."
              >
                {heroUptimeTicks.map((status, index) => (
                  <span
                    key={index}
                    className={cn(
                      'h-full flex-1 rounded-[2px]',
                      statusBarClass(status),
                      status === 'operational' && 'opacity-70',
                    )}
                  />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-subtle">
                <span>24h ago</span>
                <span>now</span>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[10px] tracking-[0.08em] text-subtle uppercase">
              <span className="tabular-nums">
                Next check in 00:
                {String(60 - (elapsed % 60)).padStart(2, '0')}
              </span>
              <span className="hidden sm:inline">Workers · fra1, iad1</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
