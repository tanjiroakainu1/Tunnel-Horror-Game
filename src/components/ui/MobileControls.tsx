import { setTouchInteract, setTouchMove, setTouchSprint, type MoveKey } from '../../lib/gameInput'

type MoveButtonProps = {
  label: string
  moveKey: MoveKey
}

function MoveButton({ label, moveKey }: MoveButtonProps) {
  const press = () => setTouchMove(moveKey, true)
  const release = () => setTouchMove(moveKey, false)

  return (
    <button
      type="button"
      aria-label={`Move ${label}`}
      onPointerDown={(e) => {
        e.preventDefault()
        e.stopPropagation()
        e.currentTarget.setPointerCapture(e.pointerId)
        press()
      }}
      onPointerUp={(e) => {
        e.preventDefault()
        release()
      }}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onContextMenu={(e) => e.preventDefault()}
      className="mobile-control-btn flex h-[3.4rem] w-[3.4rem] items-center justify-center rounded-xl border border-red-950/50 bg-black/70 text-base font-semibold text-red-300/90 active:scale-95 active:border-red-700 active:bg-red-950/60 active:text-red-300 sm:h-16 sm:w-16 sm:rounded-lg sm:text-xl"
      style={{ touchAction: 'manipulation' }}
    >
      {label}
    </button>
  )
}

type MobileControlsProps = {
  visible: boolean
  canRead: boolean
  onRead: () => void
}

export default function MobileControls({ visible, canRead, onRead }: MobileControlsProps) {
  if (!visible) return null

  return (
    <div
      data-game-ui
      className="game-controls pointer-events-none absolute inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-6"
    >
      <div className="pointer-events-none flex items-end justify-between gap-2">
        <div className="pointer-events-auto grid grid-cols-3 gap-1 sm:gap-1.5">
          <div />
          <MoveButton label="W" moveKey="forward" />
          <div />
          <MoveButton label="A" moveKey="left" />
          <MoveButton label="S" moveKey="backward" />
          <MoveButton label="D" moveKey="right" />
        </div>

        <div className="pointer-events-auto flex flex-col items-stretch gap-2">
          {canRead && (
            <button
              type="button"
              aria-label="Read paper"
              onPointerDown={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setTouchInteract(true)
                onRead()
              }}
              onPointerUp={() => setTouchInteract(false)}
              onPointerCancel={() => setTouchInteract(false)}
              className="mobile-control-btn min-h-[3rem] rounded-xl border border-amber-700/60 bg-amber-950/50 px-4 text-xs font-semibold tracking-[0.15em] text-amber-300 uppercase active:scale-95 sm:min-h-[3.4rem] sm:text-sm"
              style={{ touchAction: 'manipulation' }}
            >
              Read
            </button>
          )}
          <button
            type="button"
            aria-label="Sprint"
            onPointerDown={(e) => {
              e.preventDefault()
              e.stopPropagation()
              e.currentTarget.setPointerCapture(e.pointerId)
              setTouchSprint(true)
            }}
            onPointerUp={(e) => {
              e.preventDefault()
              setTouchSprint(false)
            }}
            onPointerCancel={() => setTouchSprint(false)}
            onLostPointerCapture={() => setTouchSprint(false)}
            onContextMenu={(e) => e.preventDefault()}
            className="mobile-control-btn flex min-h-[3.4rem] min-w-[3.4rem] items-center justify-center rounded-xl border border-red-950/50 bg-black/70 px-4 text-xs font-semibold tracking-widest text-red-400/90 uppercase active:scale-95 active:border-red-700 active:bg-red-950/60 sm:min-h-16 sm:min-w-16 sm:rounded-lg sm:text-sm"
            style={{ touchAction: 'manipulation' }}
          >
            Run
          </button>
        </div>
      </div>

      <p className="pointer-events-none mt-2 text-center text-[9px] tracking-wider text-stone-600 sm:hidden">
        Drag right side of screen to look around
      </p>
    </div>
  )
}
