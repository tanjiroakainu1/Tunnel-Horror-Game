import { useState, useCallback, useEffect, useRef } from 'react'
import { GameEngine } from '../three/gameEngine'
import type { Zone } from '../three/worldBounds'
import { getPaperById } from '../lib/storyPapers'
import { throttle } from '../lib/throttle'
import HUD from './ui/HUD'
import { setInputActive } from '../lib/gameInput'

export default function HorrorExperience() {
  const mountRef = useRef<HTMLDivElement>(null)
  const engineRef = useRef<GameEngine | null>(null)
  const [playing, setPlaying] = useState(false)
  const [zone, setZone] = useState<Zone>('tunnel')
  const [playerPos, setPlayerPos] = useState({ x: 0, z: 2 })
  const [nearbyPaper, setNearbyPaper] = useState<string | null>(null)
  const [activePaper, setActivePaper] = useState<string | null>(null)
  const [collected, setCollected] = useState<Set<string>>(new Set())
  const [paperToast, setPaperToast] = useState<{ count: number; title: string } | null>(null)
  const [justCollected, setJustCollected] = useState(false)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pulseTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const positionThrottle = useRef(
    throttle((x: number, z: number) => {
      setPlayerPos({ x, z })
    }, 150),
  )

  const showCollectionFeedback = useCallback((id: string, newCount: number) => {
    const paper = getPaperById(id)
    setPaperToast({ count: newCount, title: paper?.title ?? 'Unknown evidence' })
    setJustCollected(true)

    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setPaperToast(null), 2600)

    if (pulseTimer.current) clearTimeout(pulseTimer.current)
    pulseTimer.current = setTimeout(() => setJustCollected(false), 900)
  }, [])

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    try {
      engineRef.current = new GameEngine(el, {
        onZoneChange: setZone,
        onPositionChange: (x, z) => positionThrottle.current(x, z),
        onPaperNearby: setNearbyPaper,
        onPaperRead: (id) => {
          setCollected((prev) => {
            if (prev.has(id)) return prev
            const next = new Set(prev).add(id)
            showCollectionFeedback(id, next.size)
            return next
          })
          setActivePaper(id)
          engineRef.current?.setReading(true)
        },
      })
    } catch (err) {
      console.error('WebGL failed:', err)
    }

    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
      if (pulseTimer.current) clearTimeout(pulseTimer.current)
      engineRef.current?.dispose()
      engineRef.current = null
    }
  }, [showCollectionFeedback])

  useEffect(() => {
    engineRef.current?.setPlaying(playing)
  }, [playing])

  const enterGame = useCallback(() => {
    setInputActive(true)
    setPlaying(true)
  }, [])

  const exitGame = useCallback(() => {
    setInputActive(false)
    setPlaying(false)
    setZone('tunnel')
    setPlayerPos({ x: 0, z: 2 })
    setNearbyPaper(null)
    setActivePaper(null)
    setCollected(new Set())
    setPaperToast(null)
    setJustCollected(false)
    engineRef.current?.setReading(false)
  }, [])

  const closePaper = useCallback(() => {
    setActivePaper(null)
    engineRef.current?.setReading(false)
  }, [])

  const readPaper = useCallback(() => {
    engineRef.current?.tryInteract()
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        if (activePaper) closePaper()
        else if (playing) exitGame()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [playing, activePaper, exitGame, closePaper])

  return (
    <div className="game-root fixed inset-0 overflow-hidden bg-[#080604]">
      <div ref={mountRef} className="absolute inset-0 z-0" />
      <HUD
        playing={playing}
        zone={zone}
        playerX={playerPos.x}
        playerZ={playerPos.z}
        nearbyPaper={nearbyPaper}
        activePaper={activePaper}
        collectedIds={collected}
        paperToast={paperToast}
        justCollected={justCollected}
        onEnter={enterGame}
        onExit={exitGame}
        onReadPaper={readPaper}
        onClosePaper={closePaper}
      />
    </div>
  )
}
