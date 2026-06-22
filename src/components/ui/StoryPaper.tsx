import { getPaperById } from '../../lib/storyPapers'
import PaperTracker from './PaperTracker'
import DeveloperCredit from './DeveloperCredit'

type StoryPaperOverlayProps = {
  paperId: string
  collectedIds: Set<string>
  onClose: () => void
}

export default function StoryPaperOverlay({
  paperId,
  collectedIds,
  onClose,
}: StoryPaperOverlayProps) {
  const paper = getPaperById(paperId)
  if (!paper) return null

  return (
    <div
      data-game-ui
      className="game-safe-top absolute inset-0 z-50 flex items-center justify-center bg-black/85 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-red-900/60 bg-[#1a1410] p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundImage:
            'linear-gradient(rgba(80,60,40,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(80,60,40,0.08) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        <PaperTracker collectedIds={collectedIds} variant="overlay" justCollected />

        <p className="mb-2 text-[10px] tracking-[0.3em] text-red-900/70 uppercase">
          Reading evidence #{paper.order}
        </p>
        <h2
          className="mb-2 font-serif text-3xl tracking-wide text-red-700 sm:text-4xl"
          style={{ textShadow: '0 0 20px rgba(120,0,0,0.5)' }}
        >
          {paper.title}
        </h2>
        <p className="mb-6 text-sm tracking-wider text-stone-400 italic sm:text-base">{paper.subtitle}</p>
        <div className="mb-6 whitespace-pre-wrap rounded border border-stone-800/70 bg-black/20 p-4 font-serif text-base leading-8 tracking-wide text-stone-200 sm:p-6 sm:text-lg">
          {paper.body}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full border border-red-900/50 bg-red-950/40 py-2.5 text-xs tracking-[0.25em] text-red-400 uppercase transition-colors hover:border-red-700 hover:bg-red-900/50"
          style={{ touchAction: 'manipulation' }}
        >
          Close — Press Esc
        </button>
        <DeveloperCredit variant="overlay" />
      </div>
    </div>
  )
}
