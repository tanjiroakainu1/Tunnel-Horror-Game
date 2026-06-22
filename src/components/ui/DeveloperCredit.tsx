import { DEVELOPER_NAME } from '../../lib/credits'

type DeveloperCreditProps = {
  variant?: 'menu' | 'hud' | 'overlay'
}

export default function DeveloperCredit({ variant = 'menu' }: DeveloperCreditProps) {
  if (variant === 'hud') {
    return (
      <p className="pointer-events-none absolute bottom-[max(0.5rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-10 hidden text-[8px] tracking-[0.2em] text-stone-700 uppercase sm:block">
        Dev — {DEVELOPER_NAME}
      </p>
    )
  }

  if (variant === 'overlay') {
    return (
      <p className="mt-4 text-center text-[9px] tracking-[0.22em] text-stone-600 uppercase">
        Developed by <span className="text-stone-500">{DEVELOPER_NAME}</span>
      </p>
    )
  }

  return (
    <footer className="game-safe-bottom w-full shrink-0 border-t border-red-950/25 px-4 py-3 text-center">
      <p className="text-[9px] tracking-[0.28em] text-stone-600 uppercase sm:text-[10px]">
        Developed by
      </p>
      <p className="mt-0.5 text-[11px] tracking-[0.18em] text-stone-400 sm:text-xs">
        {DEVELOPER_NAME}
      </p>
    </footer>
  )
}
