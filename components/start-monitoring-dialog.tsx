'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type DialogMode = 'signup' | 'signin'

type ButtonVariant = 'default' | 'outline' | 'secondary' | 'ghost'

const inputClass =
  'h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground placeholder:text-subtle outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30'

export function StartMonitoringButton({
  mode = 'signup',
  variant = 'default',
  className,
  children,
}: {
  mode?: DialogMode
  variant?: ButtonVariant
  className?: string
  children: React.ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const titleId = useId()
  const emailId = useId()
  const urlId = useId()
  const passwordId = useId()
  const [submitted, setSubmitted] = useState<{
    email: string
    url: string
  } | null>(null)

  useEffect(() => {
    if (submitted) headingRef.current?.focus()
  }, [submitted])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSubmitted({
      email: String(data.get('email') ?? ''),
      url: String(data.get('url') ?? ''),
    })
  }

  return (
    <>
      <Button
        variant={variant}
        className={className}
        onClick={() => {
          setSubmitted(null)
          dialogRef.current?.showModal()
        }}
      >
        {children}
      </Button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setSubmitted(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close()
        }}
        className="m-auto w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl shadow-black"
      >
        <div className="relative p-6">
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => dialogRef.current?.close()}
            className="absolute top-4 right-4 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <X className="size-4" />
          </button>

          {submitted ? (
            <div role="status">
              <span className="flex size-9 items-center justify-center rounded-full border border-status-operational/30 bg-status-operational/10 text-status-operational">
                <Check className="size-4" />
              </span>
              <h2
                ref={headingRef}
                id={titleId}
                tabIndex={-1}
                className="mt-4 text-lg font-semibold tracking-tight outline-none"
              >
                {mode === 'signup' ? 'Request received' : 'Signed in'}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {mode === 'signup' ? (
                  <>
                    We&apos;d normally send a confirmation link to{' '}
                    <span className="font-mono text-xs text-foreground">
                      {submitted.email}
                    </span>
                    {submitted.url ? (
                      <>
                        {' '}
                        and start checking{' '}
                        <span className="font-mono text-xs text-foreground">
                          {submitted.url}
                        </span>
                      </>
                    ) : null}
                    . This preview is front-end only, so no account was
                    created.
                  </>
                ) : (
                  <>
                    This preview is front-end only, so authentication is not
                    connected and no session was created.
                  </>
                )}
              </p>
              <Button
                className="mt-5 h-10 w-full"
                onClick={() => dialogRef.current?.close()}
              >
                Done
              </Button>
            </div>
          ) : (
            <>
              <p className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
                Monitor · {mode === 'signup' ? 'Get started' : 'Welcome back'}
              </p>
              <h2
                id={titleId}
                className="mt-2 text-xl font-semibold tracking-tight"
              >
                {mode === 'signup' ? 'Start monitoring' : 'Sign in to Monitor'}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {mode === 'signup'
                  ? 'No credit card required. Add your first monitor in minutes.'
                  : 'Enter the email and password for your workspace.'}
              </p>

              <form
                className="mt-6 flex flex-col gap-4"
                onSubmit={handleSubmit}
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={emailId}
                    className="text-xs font-medium text-foreground"
                  >
                    Work email
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    className={inputClass}
                  />
                </div>

                {mode === 'signup' ? (
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={urlId}
                      className="text-xs font-medium text-foreground"
                    >
                      First monitor{' '}
                      <span className="font-normal text-subtle">
                        (optional)
                      </span>
                    </label>
                    <input
                      id={urlId}
                      name="url"
                      type="url"
                      placeholder="https://yourapp.com"
                      className={cn(inputClass, 'font-mono text-xs')}
                    />
                  </div>
                ) : (
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={passwordId}
                      className="text-xs font-medium text-foreground"
                    >
                      Password
                    </label>
                    <input
                      id={passwordId}
                      name="password"
                      type="password"
                      required
                      minLength={8}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      className={inputClass}
                    />
                  </div>
                )}

                <Button type="submit" className="mt-1 h-10 w-full">
                  {mode === 'signup' ? 'Create workspace' : 'Sign in'}
                  <ArrowRight className="size-4" />
                </Button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
