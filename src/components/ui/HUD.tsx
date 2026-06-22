import MobileControls from './MobileControls'
import StoryPaperOverlay from './StoryPaper'
import PaperTracker from './PaperTracker'
import PaperToast from './PaperToast'
import WorldMap from './WorldMap'
import DeveloperCredit from './DeveloperCredit'
import type { Zone } from '../../three/worldBounds'
import { isTouchDevice } from '../../lib/device'
import { TOTAL_PAPERS } from '../../lib/storyPapers'

type HUDProps = {
  playing: boolean
  zone: Zone
  playerX: number
  playerZ: number
  nearbyPaper: string | null
  activePaper: string | null
  collectedIds: Set<string>
  paperToast: { count: number; title: string } | null
  justCollected: boolean
  onEnter: () => void
  onExit: () => void
  onReadPaper: () => void
  onClosePaper: () => void
}

const ZONE_LABELS: Record<Zone, { title: string; hint: string }> = {
  tunnel: {
    title: 'The Tunnel',
    hint: 'Three forks ahead — nine paths, one truth. Choose wisely.',
  },
  ash: {
    title: 'Ash Corridor',
    hint: 'Something burned here. The soot still breathes.',
  },
  redmaw: {
    title: 'Red Maw',
    hint: 'The light dies in this tunnel. Something feeds on it.',
  },
  whisper: {
    title: 'Whisper Path',
    hint: 'You hear singing… find the papers before she finds you.',
  },
  forgotten: {
    title: 'Forgotten Hall',
    hint: 'Official records left behind — read what they tried to bury.',
  },
  bone: {
    title: 'Bone Depth',
    hint: 'Not all of her was found. Not enough to bury.',
  },
  mirror: {
    title: 'Mirror Vault',
    hint: "Don't look directly at the glass. She's standing behind you.",
  },
  static: {
    title: 'Static Vein',
    hint: 'Her voice is in the signal. Listen through the noise.',
  },
  hollow: {
    title: 'Hollow Reach',
    hint: 'The deepest spur. She marked this place with a red X.',
  },
  nursery: {
    title: 'Nursery Loop',
    hint: 'A lullaby still circles here. The toys were never moved.',
  },
  flooded: {
    title: 'Flooded Annex',
    hint: 'Water remembers every footstep. Something is wading below.',
  },
  houseTunnel: {
    title: 'House Tunnel Entrance',
    hint: 'A secret passage behind the foyer. Lily used this every night.',
  },
  castle: {
    title: 'The Castle',
    hint: 'Stone halls beyond the gate. Something watches from the throne.',
  },
  house: {
    title: 'Inside the House',
    hint: 'The Marsh family is still waiting for Lily.',
  },
}

export default function HUD({
  playing,
  zone,
  playerX,
  playerZ,
  nearbyPaper,
  activePaper,
  collectedIds,
  paperToast,
  justCollected,
  onEnter,
  onExit,
  onReadPaper,
  onClosePaper,
}: HUDProps) {
  const zoneInfo = ZONE_LABELS[zone]
  const touch = isTouchDevice()

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.7) 100%)',
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.06]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px',
        }}
      />

      {playing && !activePaper && (
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <div className="relative h-5 w-5">
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-red-900/40" />
            <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-red-900/40" />
          </div>
        </div>
      )}

      {!playing && (
        <div className="game-safe-top absolute inset-0 z-30 flex flex-col bg-black/80">
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-6 sm:px-6">
            <p className="mb-2 text-center text-[10px] tracking-[0.35em] text-red-950 uppercase sm:text-xs sm:tracking-[0.4em]">
              Story Mode
            </p>
            <h1
              className="title-pulse mb-3 text-center text-3xl tracking-[0.25em] text-red-800 uppercase sm:mb-4 sm:text-4xl sm:tracking-[0.3em] md:text-5xl"
              style={{ textShadow: '0 0 30px rgba(180,0,0,0.9)' }}
            >
              The Tunnel
            </h1>
            <div className="mb-4 w-full max-w-xs sm:mb-6">
              <PaperTracker collectedIds={collectedIds} variant="menu" />
            </div>
            <p className="mb-6 max-w-sm text-center text-[11px] leading-relaxed text-stone-500 sm:mb-8 sm:text-xs">
              Explore 13 areas — tunnels, the House, House Tunnel Entrance, Castle,
              and more. Collect all {TOTAL_PAPERS} papers. Use the map to find your way.
            </p>
            <button
              id="enter-btn"
              type="button"
              data-game-ui
              onClick={onEnter}
              className="cursor-pointer border border-red-900/60 bg-red-950/50 px-6 py-3 text-xs tracking-[0.2em] text-red-400 uppercase backdrop-blur-sm transition-[transform,background-color,border-color,color] duration-75 hover:border-red-600 hover:bg-red-900/60 hover:text-red-300 active:scale-95 sm:px-8 sm:text-sm sm:tracking-[0.25em]"
              style={{ touchAction: 'manipulation' }}
            >
              Enter the Darkness
            </button>
          </div>
          <DeveloperCredit variant="menu" />
        </div>
      )}

      {playing && !activePaper && (
        <>
          <header className="game-safe-top pointer-events-none absolute inset-x-0 top-0 z-20 p-3 sm:p-4 md:p-5">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2 sm:gap-3">
              <div className="min-w-0">
                <WorldMap zone={zone} playerX={playerX} playerZ={playerZ} compact={touch} />
              </div>
              <div className="pointer-events-auto flex flex-col items-end gap-1.5 sm:gap-2">
                <button
                  type="button"
                  data-game-ui
                  onClick={onExit}
                  className="rounded border border-red-950/50 bg-black/70 px-2.5 py-1 text-[9px] tracking-widest text-red-900/70 uppercase backdrop-blur-sm transition-colors hover:border-red-800 hover:text-red-700 sm:px-3 sm:py-1.5 sm:text-[10px]"
                  style={{ touchAction: 'manipulation' }}
                >
                  Exit
                </button>
                <div className="w-[6.5rem] sm:w-44 md:w-48">
                  <PaperTracker
                    collectedIds={collectedIds}
                    variant="hud"
                    justCollected={justCollected}
                  />
                </div>
              </div>
              <div className="col-span-2 min-w-0 border-t border-red-950/30 pt-2">
                <p className="truncate text-[10px] tracking-[0.2em] text-red-300/90 uppercase sm:text-xs sm:tracking-[0.25em]">
                  {zoneInfo.title}
                </p>
                <p className="mt-0.5 hidden max-w-md text-[10px] leading-relaxed tracking-wider text-stone-400 sm:block">
                  {zoneInfo.hint}
                </p>
              </div>
            </div>
          </header>

          {paperToast && (
            <PaperToast
              count={paperToast.count}
              total={TOTAL_PAPERS}
              title={paperToast.title}
            />
          )}

          <DeveloperCredit variant="hud" />
        </>
      )}

      {playing && nearbyPaper && !activePaper && !touch && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 z-30 flex -translate-y-1/2 justify-center">
          <button
            type="button"
            data-game-ui
            onClick={onReadPaper}
            className="pointer-events-auto animate-pulse border border-amber-800/60 bg-black/70 px-5 py-2 text-xs tracking-[0.2em] text-amber-400/90 uppercase backdrop-blur-sm"
            style={{ touchAction: 'manipulation' }}
          >
            Press E — Read Paper
          </button>
        </div>
      )}

      {activePaper && (
        <StoryPaperOverlay
          paperId={activePaper}
          collectedIds={collectedIds}
          onClose={onClosePaper}
        />
      )}

      <MobileControls
        visible={playing && !activePaper && touch}
        canRead={!!nearbyPaper}
        onRead={onReadPaper}
      />
    </>
  )
}
