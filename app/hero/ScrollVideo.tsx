import { useRef, useState } from 'react'

import { gsap, useGSAP } from '@/motion/gsap'

import { HERO_VIDEO } from './heroAssets'

const FRAME = 1 / 24

/**
 * Desktop: a muted <video> that never plays. Each tick moves `currentTime` toward the scroll
 * position, one seek at a time, so fast scrolling never queues up a pile of seeks.
 */
export function ScrollVideo({ progress }: { progress: React.RefObject<number> }) {
  let videoRef = useRef<HTMLVideoElement>(null)
  let [buffered, setBuffered] = useState(0)
  let [ready, setReady] = useState(false)

  useGSAP(() => {
    let video = videoRef.current
    if (!video) return

    function tick() {
      if (!video?.duration || video.seeking) return
      let target = progress.current * (video.duration - FRAME)
      if (Math.abs(video.currentTime - target) >= FRAME / 2) video.currentTime = target
    }

    function onProgress() {
      if (!video?.duration || video.buffered.length === 0) return
      setBuffered(video.buffered.end(video.buffered.length - 1) / video.duration)
    }

    let onReady = () => setReady(true)
    video.addEventListener('progress', onProgress)
    video.addEventListener('loadeddata', onReady)
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      video.removeEventListener('progress', onProgress)
      video.removeEventListener('loadeddata', onReady)
    }
  })

  return (
    <>
      <video
        ref={videoRef}
        src={HERO_VIDEO}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        tabIndex={-1}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
      {buffered < 1 ? (
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-white/10">
          <div
            className="h-full bg-white/50 transition-[width] duration-300"
            style={{ width: `${buffered * 100}%` }}
          />
        </div>
      ) : null}
    </>
  )
}
