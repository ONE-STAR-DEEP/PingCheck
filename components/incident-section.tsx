'use client'

import { useState } from 'react'
import { Check, Mail, MessageSquare, Webhook } from 'lucide-react'

import { Section, SectionHeading } from '@/components/section-heading'
import { StatusDot } from '@/components/status-dot'
import { Button } from '@/components/ui/button'

const alerts = [
  'Down, degraded and recovery alerts',
  'Endpoint, status code and response time in every alert',
  'Acknowledge an incident to mark it as being handled',
]

const channels = [
  { icon: Mail, label: 'Email' },
  { icon: Webhook, label: 'Webhooks' },
  { icon: MessageSquare, label: 'Chat apps' },
]

export function IncidentSection() {
  const [acknowledged, setAcknowledged] = useState(false)

  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Incident notifications"
            title="Know when something goes wrong."
            description="When a monitor fails, Monitor opens an incident with the endpoint, status code, response time and exact timestamp — then tells you. When the service recovers, a second notification closes the loop with total downtime."
          />

          <ul className="mt-8 flex flex-col gap-3">
            {alerts.map((alert) => (
              <li
                key={alert}
                className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85"
              >
                <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full border border-border bg-elevated text-foreground">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {alert}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
              Channels
            </span>
            {channels.map((channel) => {
              const Icon = channel.icon
              return (
                <span
                  key={channel.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground"
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {channel.label}
                </span>
              )
            })}
          </div>
        </div>

        {/* Notification mockups */}
        <div className="flex flex-col">
          <article
            aria-label="Critical incident notification"
            className="rounded-xl border border-status-down/30 bg-card p-5 shadow-[0_24px_80px_-40px_rgba(239,68,68,0.45)] sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-status-down uppercase">
                <StatusDot status="down" pulse />
                Critical incident
              </span>
              <span className="font-mono text-[11px] text-subtle">
                Email · 10:42:18 AM
              </span>
            </div>

            <h3 className="mt-4 text-lg font-medium tracking-tight text-foreground">
              Payment API is down.
            </h3>

            <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Endpoint
                </dt>
                <dd className="mt-1 font-mono text-[13px] break-all text-foreground">
                  api.example.com/payments
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Status
                </dt>
                <dd className="mt-1 font-mono text-[13px] text-status-down">
                  HTTP 503
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Detected
                </dt>
                <dd className="mt-1 font-mono text-[13px] tabular-nums text-foreground">
                  10:42:18 AM
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Response time
                </dt>
                <dd className="mt-1 font-mono text-[13px] text-status-degraded">
                  Timeout
                </dd>
              </div>
            </dl>

            <div
              aria-live="polite"
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-5"
            >
              {acknowledged ? (
                <>
                  <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-status-operational/30 bg-status-operational/10 px-3 text-xs font-medium text-status-operational">
                    <Check className="size-3.5" aria-hidden="true" />
                    Incident acknowledged
                  </span>
                  <span className="text-xs text-muted-foreground">
                    You&apos;ll still receive the recovery notification.
                  </span>
                </>
              ) : (
                <>
                  <Button
                    className="h-8 px-3.5 text-xs"
                    onClick={() => setAcknowledged(true)}
                  >
                    Acknowledge incident
                  </Button>
                  <span className="text-xs text-muted-foreground">
                    Stops repeat alerts for this incident.
                  </span>
                </>
              )}
            </div>
          </article>

          <div
            aria-hidden="true"
            className="ml-8 h-7 w-px bg-border sm:ml-10"
          />

          <article
            aria-label="Recovery notification"
            className="rounded-xl border border-status-operational/25 bg-card p-5 shadow-2xl shadow-black sm:ml-10 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
              <span className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-status-operational uppercase">
                <StatusDot status="operational" />
                Resolved
              </span>
              <span className="font-mono text-[11px] text-subtle">
                Email · 10:48:32 AM
              </span>
            </div>

            <h3 className="mt-4 text-lg font-medium tracking-tight text-foreground">
              Payment API is back online.
            </h3>

            <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Resolved
                </dt>
                <dd className="mt-1 font-mono text-[13px] tabular-nums text-foreground">
                  10:48:32 AM
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Status
                </dt>
                <dd className="mt-1 font-mono text-[13px] text-status-operational">
                  HTTP 200
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] tracking-[0.12em] text-subtle uppercase">
                  Downtime
                </dt>
                <dd className="mt-1 font-mono text-[13px] tabular-nums text-foreground">
                  6 minutes 14 seconds
                </dd>
              </div>
            </dl>
          </article>
        </div>
      </div>
    </Section>
  )
}
