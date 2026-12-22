'use client'

import { useId, useRef } from 'react'
import { X } from 'lucide-react'

import type { FooterInfoTopic } from '@/lib/monitoring-data'

interface InfoContent {
  label: string
  title: string
  intro: string
  entries?: { heading: string; meta?: string; body: string }[]
  paragraphs?: string[]
}

const infoContent: Record<FooterInfoTopic, InfoContent> = {
  changelog: {
    label: 'Changelog',
    title: 'Changelog',
    intro: 'Recent changes to Monitor. This is sample release notes for the preview.',
    entries: [
      {
        heading: 'Degraded state detection',
        meta: 'v0.4.0 · December 2026',
        body: 'Monitors now separate “down” from “degraded” based on response-time thresholds, so slow endpoints surface before they start failing checks.',
      },
      {
        heading: 'SSL certificate tracking',
        meta: 'v0.3.0 · November 2026',
        body: 'Each HTTPS monitor shows certificate expiry and flags certificates approaching renewal.',
      },
      {
        heading: 'Client grouping',
        meta: 'v0.2.0 · October 2026',
        body: 'Monitors can be organized by client or project, with a filtered view for each group.',
      },
    ],
  },
  privacy: {
    label: 'Privacy',
    title: 'Privacy',
    intro: 'Placeholder policy for the PingCheck product preview.',
    paragraphs: [
      'PingCheck sends scheduled HTTP requests to the URLs you register. Those requests are ordinary external requests: no agents, scripts or tracking code are installed on your servers.',
      'Check results, response times and incident records are stored to build uptime history and send the notifications you configure. In a live product, account details would be used only to operate the service.',
      'This page is placeholder copy for a landing page preview and is not a binding privacy policy.',
    ],
  },
  terms: {
    label: 'Terms',
    title: 'Terms',
    intro: 'Placeholder terms for the PingCheck product preview.',
    paragraphs: [
      'PingCheck is presented here as a product concept. Pricing, plan limits and feature names shown on this page are placeholders and may change before launch.',
      'Monitoring results depend on network conditions between the checking infrastructure and your service. Availability figures on this page come from sample data.',
      'This page is placeholder copy for a landing page preview and is not a binding agreement.',
    ],
  },
}

export function InfoTrigger({
  topic,
  className,
}: {
  topic: FooterInfoTopic
  className?: string
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const content = infoContent[topic]

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => dialogRef.current?.showModal()}
      >
        {content.label}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close()
        }}
        className="m-auto max-h-[min(80vh,40rem)] w-[calc(100vw-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl shadow-black"
      >
        <div className="relative p-6 sm:p-7">
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-4 right-4 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <X className="size-4" />
          </button>

          <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
            PingCheck
          </p>
          <h2
            id={titleId}
            className="mt-2 text-xl font-semibold tracking-tight"
          >
            {content.title}
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            {content.intro}
          </p>

          <div className="mt-6 flex flex-col gap-5 overflow-y-auto">
            {content.entries?.map((entry) => (
              <div
                key={entry.heading}
                className="border-t border-border pt-4 first:border-t-0 first:pt-0"
              >
                <h3 className="text-sm font-medium text-foreground">
                  {entry.heading}
                </h3>
                {entry.meta ? (
                  <p className="mt-1 font-mono text-[11px] text-subtle">
                    {entry.meta}
                  </p>
                ) : null}
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {entry.body}
                </p>
              </div>
            ))}
            {content.paragraphs?.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
