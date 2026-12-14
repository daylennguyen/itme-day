import { Button } from '@/components/Button'
import { Container } from '@/components/Container'

export function NotFound({
  code = '404',
  title = 'Page Not Found',
  message = 'Sorry, we couldn’t find the page you’re looking for.',
}: {
  code?: string
  title?: string
  message?: string
}) {
  return (
    <Container className="flex h-full items-center pt-16 sm:pt-32">
      <div className="flex flex-col items-center">
        <p className="text-base font-semibold text-zinc-400 dark:text-zinc-500">{code}</p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-balance text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {title}
        </h1>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">{message}</p>
        <Button href="/" variant="secondary" className="mt-4">
          Go Back Home
        </Button>
      </div>
    </Container>
  )
}
