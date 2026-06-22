import { memo } from 'react'
import { STORY_PAPERS, TOTAL_PAPERS } from '../../lib/storyPapers'

type PaperTrackerProps = {
  collectedIds: Set<string>
  variant?: 'hud' | 'overlay' | 'menu'
  justCollected?: boolean
}

function PaperTracker({
  collectedIds,
  variant = 'hud',
  justCollected = false,
}: PaperTrackerProps) {
  const count = collectedIds.size
  const complete = count >= TOTAL_PAPERS
  const pct = Math.round((count / TOTAL_PAPERS) * 100)

  const isHud = variant === 'hud'
  const isOverlay = variant === 'overlay'
  const isMenu = variant === 'menu'

  return (
    <div
      className={[
        'game-panel border backdrop-blur-sm transition-[border-color,box-shadow] duration-300',
        justCollected ? 'paper-tracker-pulse border-amber-700/70' : 'border-red-950/50',
        isHud && 'rounded-md bg-black/75 px-2 py-2 sm:px-3 sm:py-2.5',
        isOverlay && 'mb-4 rounded border-red-900/40 bg-black/40 px-4 py-3',
        isMenu && 'rounded-lg border-red-900/30 bg-red-950/20 px-5 py-4',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex items-center justify-between gap-2">
        <p
          className={[
            'tracking-[0.18em] uppercase',
            isHud ? 'text-[8px] text-red-900/80 sm:text-[9px]' : 'text-[10px] text-red-800/70',
          ].join(' ')}
        >
          Evidence
        </p>
        {complete && (
          <span className="text-[8px] tracking-widest text-amber-500/90 uppercase sm:text-[9px]">
            Done
          </span>
        )}
      </div>

      <div className="mt-1 flex items-baseline gap-1.5 sm:gap-2">
        <span
          className={[
            'font-serif tabular-nums',
            isHud ? 'text-xl text-amber-400/95 sm:text-2xl' : 'text-3xl text-amber-400',
            justCollected && 'paper-count-pop',
          ]
            .filter(Boolean)
            .join(' ')}
          style={{ textShadow: '0 0 12px rgba(200,120,40,0.4)' }}
        >
          {count}
        </span>
        <span className={isHud ? 'text-xs text-stone-500 sm:text-sm' : 'text-base text-stone-500'}>
          / {TOTAL_PAPERS}
        </span>
        {!isHud && (
          <span className="ml-1 text-[10px] tracking-wide text-stone-600">
            {complete ? 'papers — case closed' : 'papers found'}
          </span>
        )}
      </div>

      <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-red-950/40 sm:mt-2 sm:h-1.5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-red-900 to-amber-600 transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>

      {!isHud && (
        <div
          className={[
            'mt-2.5 grid gap-0.5',
            TOTAL_PAPERS > 14 ? 'grid-cols-10' : TOTAL_PAPERS > 10 ? 'grid-cols-7' : 'grid-cols-8',
          ].join(' ')}
        >
          {STORY_PAPERS.map((paper) => {
            const found = collectedIds.has(paper.id)
            return (
              <div
                key={paper.id}
                title={found ? paper.title : `Evidence ${paper.order}`}
                className={[
                  'h-2 rounded-sm border',
                  found
                    ? 'border-amber-700/60 bg-amber-600/35'
                    : 'border-red-950/40 bg-red-950/20',
                ].join(' ')}
              />
            )
          })}
        </div>
      )}

      {isMenu && (
        <p className="mt-3 text-center text-[10px] tracking-wider text-stone-600">
          Collect all {TOTAL_PAPERS} papers to uncover Lily&apos;s fate
        </p>
      )}
    </div>
  )
}

export default memo(PaperTracker)
