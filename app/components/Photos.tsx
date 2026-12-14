import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import { Image, type Picture as StaticImageData } from '@/components/Image'
import { CometCard } from '@/components/ui/comet-card'
import image1 from '@/images/photos/image-1.jpg'
import image2 from '@/images/photos/image-2.jpg'
import image3 from '@/images/photos/image-3.jpg'
import image4 from '@/images/photos/image-4.jpg'
import image5 from '@/images/photos/image-5.jpg'
import { useReducedMotion } from '@/motion/useReducedMotion'

type Photo = {
  src: StaticImageData
  alt: string
  rotation: string
}

const photos: ReadonlyArray<Photo> = [
  {
    src: image2,
    alt: 'Jellyfish with trailing tentacles in blue water',
    rotation: 'rotate-2',
  },
  {
    src: image3,
    alt: 'Child in a karate gi beside a close-up portrait',
    rotation: '-rotate-2',
  },
  {
    src: image4,
    alt: 'Person standing under a red torii gate',
    rotation: 'rotate-2',
  },
  {
    src: image5,
    alt: 'Person holding a camera to their face',
    rotation: 'rotate-2',
  },
  {
    src: image1,
    alt: 'Deer in profile in warm sunlight',
    rotation: '-rotate-2',
  },
]

function useDragScroll() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let pointerId: number | null = null
    let startX = 0
    let startY = 0
    let startScroll = 0
    let lastX = 0
    let lastTime = 0
    let velocity = 0
    let dragging = false
    let frame = 0

    const stopCoast = () => cancelAnimationFrame(frame)

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return
      stopCoast()
      pointerId = event.pointerId
      startX = lastX = event.clientX
      startY = event.clientY
      startScroll = el.scrollLeft
      lastTime = event.timeStamp
      velocity = 0
      dragging = false
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return
      const dx = event.clientX - startX
      const dy = event.clientY - startY

      if (!dragging) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
        if (Math.abs(dy) > Math.abs(dx)) {
          pointerId = null
          return
        }
        dragging = true
        el.setPointerCapture(event.pointerId)
        el.dataset.dragging = 'true'
      }

      event.preventDefault()
      const dt = Math.max(event.timeStamp - lastTime, 1)
      velocity = velocity * 0.65 + ((event.clientX - lastX) / dt) * 0.35
      lastX = event.clientX
      lastTime = event.timeStamp
      el.scrollLeft = startScroll - dx
    }

    const finish = (event: PointerEvent) => {
      if (event.pointerId !== pointerId) return
      pointerId = null
      delete el.dataset.dragging
      if (!dragging || reducedMotion) return
      dragging = false

      let step = -velocity * 16
      const coast = () => {
        if (Math.abs(step) < 0.4) return
        el.scrollLeft += step
        step *= 0.94
        frame = requestAnimationFrame(coast)
      }
      frame = requestAnimationFrame(coast)
    }

    const blockImageDrag = (event: Event) => event.preventDefault()

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove, { passive: false })
    el.addEventListener('pointerup', finish)
    el.addEventListener('pointercancel', finish)
    el.addEventListener('dragstart', blockImageDrag)

    return () => {
      stopCoast()
      el.removeEventListener('pointerdown', onPointerDown)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerup', finish)
      el.removeEventListener('pointercancel', finish)
      el.removeEventListener('dragstart', blockImageDrag)
    }
  }, [])

  return ref
}

export function Photos() {
  const reduceMotion = useReducedMotion()
  const scrollerRef = useDragScroll()

  return (
    <div className="mt-16 sm:mt-20">
      <section
        ref={scrollerRef}
        data-lenis-prevent-horizontal
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scroll region must be focusable so keyboard users can scroll it.
        tabIndex={0}
        aria-label="Photo strip. Scroll horizontally, or drag."
        className="cursor-grab overflow-x-auto overscroll-x-contain pt-10 pb-16 [scrollbar-width:none] [touch-action:pan-y] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-500 data-dragging:cursor-grabbing dark:focus-visible:outline-teal-400 [&::-webkit-scrollbar]:hidden"
      >
        <ul
          aria-label="Photos"
          className="flex w-max list-none gap-5 pr-[max(2rem,12vw)] pl-4 sm:gap-8 sm:pl-[max(4rem,calc(50vw-21rem))] lg:pl-[max(7rem,calc(50vw-32rem))]"
        >
          {photos.map((photo, index) => (
            <li key={photo.src.img.src} className="group relative flex-none select-none hover:z-10">
              <CometCard
                rotateDepth={reduceMotion ? 0 : 14}
                translateDepth={reduceMotion ? 0 : 12}
                className={clsx(
                  'rounded-xl select-none transition-[filter] duration-300 hover:brightness-110 motion-reduce:hover:brightness-100 sm:rounded-2xl',
                  photo.rotation,
                )}
              >
                <div className="relative aspect-9/10 w-44 overflow-hidden rounded-xl bg-zinc-100 shadow-xl shadow-zinc-800/10 ring-1 ring-white/40 transition-[box-shadow,ring-color] duration-300 group-hover:shadow-2xl group-hover:ring-white/70 sm:w-72 sm:rounded-2xl dark:bg-zinc-800 dark:shadow-black/30 dark:ring-white/10 dark:group-hover:ring-white/25">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    sizes="(min-width: 640px) 18rem, 11rem"
                    priority={index === 0}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              </CometCard>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
