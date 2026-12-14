import { Footer } from '@/components/Footer'
import { GeminiWave } from '@/components/GeminiWave'
import { Header } from '@/components/Header'
import { WavePauseProvider } from '@/components/WavePause'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <WavePauseProvider>
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-[calc(env(safe-area-inset-top,0px)+0.75rem)] focus-visible:left-4 focus-visible:z-[60] focus-visible:rounded-full focus-visible:bg-teal-500 focus-visible:px-4 focus-visible:py-2 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        Skip to Content
      </a>
      <GeminiWave />
      <div className="relative flex w-full flex-col pb-[env(safe-area-inset-bottom,0px)]">
        <Header />
        <main
          id="main"
          tabIndex={-1}
          className="page-transition flex-auto scroll-mt-24 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500"
        >
          {children}
        </main>
        <Footer />
      </div>
    </WavePauseProvider>
  )
}
