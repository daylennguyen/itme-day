import { useActionState, useEffect, useRef } from 'react'
import { Button } from '@/components/Button'
import type { SubscribeResult } from '@/lib/newsletter'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function Spinner(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" opacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

type State = { error?: string; done?: boolean }

async function subscribe(_previous: State, formData: FormData): Promise<State> {
  try {
    let response = await fetch('/api/subscribe', { method: 'POST', body: formData })
    let result = (await response.json()) as SubscribeResult
    return result.ok ? { done: true } : { error: result.error }
  } catch {
    return { error: 'Sorry, something went wrong. Please try again later.' }
  }
}

export function Newsletter() {
  const [state, formAction, pending] = useActionState(subscribe, {})
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (state.error) {
      inputRef.current?.focus()
    }
  }, [state.error])

  return (
    <form action={formAction}>
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay Up to Date</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>
      {state.done ? (
        <p role="status" className="mt-6 text-sm font-medium text-teal-700 dark:text-teal-300">
          Thanks for subscribing. You’ll hear from me when something new is up.
        </p>
      ) : (
        <div className="mt-6 flex items-center">
          <span className="flex min-w-0 flex-auto p-px">
            <input
              ref={inputRef}
              type="email"
              name="email"
              placeholder="you@example.com…"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              aria-label="Email address"
              aria-invalid={state.error ? true : undefined}
              aria-describedby={state.error ? 'newsletter-error' : undefined}
              required
              className="w-full appearance-none rounded-[calc(var(--radius-md)-1px)] bg-white px-3 py-[calc(--spacing(2)-1px)] text-base text-zinc-900 shadow-md shadow-zinc-800/5 outline outline-zinc-900/10 placeholder:text-zinc-400 focus-visible:ring-4 focus-visible:ring-teal-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 sm:text-sm dark:bg-zinc-950/75 dark:text-zinc-100 dark:outline-white/15 dark:placeholder:text-zinc-500 dark:focus-visible:ring-teal-400/10 dark:focus-visible:outline-teal-400"
            />
          </span>
          <Button
            type="submit"
            variant="accent"
            className="ml-4 flex-none disabled:opacity-60"
            disabled={pending}
          >
            {pending ? (
              <>
                <Spinner className="h-4 w-4 motion-safe:animate-spin" />
                Subscribing…
              </>
            ) : (
              'Subscribe'
            )}
          </Button>
        </div>
      )}
      <div aria-live="polite" aria-atomic="true">
        {state.error ? (
          <p id="newsletter-error" className="mt-3 text-sm text-red-600 dark:text-red-400">
            {state.error}
          </p>
        ) : null}
      </div>
    </form>
  )
}
