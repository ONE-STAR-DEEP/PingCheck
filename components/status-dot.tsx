import { cn } from '@/lib/utils'
import type { Status } from '@/lib/monitoring-data'

export const statusMeta: Record<
  Status,
  { dot: string; text: string; label: string }
> = {
  operational: {
    dot: 'bg-status-operational',
    text: 'text-status-operational',
    label: 'Operational',
  },
  degraded: {
    dot: 'bg-status-degraded',
    text: 'text-status-degraded',
    label: 'Degraded',
  },
  down: {
    dot: 'bg-status-down',
    text: 'text-status-down',
    label: 'Down',
  },
}

export function StatusDot({
  status,
  pulse = false,
  className,
}: {
  status: Status
  pulse?: boolean
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative inline-flex size-2 shrink-0', className)}
    >
      {pulse && (
        <span
          className={cn(
            'absolute inline-flex size-full rounded-full opacity-60 animate-ping motion-reduce:animate-none',
            statusMeta[status].dot,
          )}
        />
      )}
      <span
        className={cn(
          'relative inline-flex size-2 rounded-full',
          statusMeta[status].dot,
        )}
      />
    </span>
  )
}

export function StatusBadge({
  status,
  className,
  label,
}: {
  status: Status
  className?: string
  label?: string
}) {
  const meta = statusMeta[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-medium',
        meta.text,
        className,
      )}
    >
      <StatusDot status={status} pulse={status !== 'operational'} />
      {label ?? meta.label}
    </span>
  )
}

export function statusBarClass(status: Status) {
  return status === 'operational'
    ? 'bg-status-operational/75'
    : status === 'degraded'
      ? 'bg-status-degraded'
      : 'bg-status-down'
}
