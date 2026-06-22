type PaperToastProps = {
  count: number
  total: number
  title: string
}

export default function PaperToast({ count, total, title }: PaperToastProps) {
  return (
    <div className="paper-toast game-safe-top pointer-events-none absolute inset-x-0 top-16 z-40 flex justify-center px-3 sm:top-20 sm:px-4">
      <div className="flex max-w-sm items-center gap-3 rounded border border-amber-800/50 bg-black/80 px-4 py-3 backdrop-blur-md">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-amber-700/40 bg-amber-950/40 font-serif text-lg text-amber-400">
          {count}
        </div>
        <div>
          <p className="text-[10px] tracking-[0.2em] text-amber-500/90 uppercase">Evidence collected</p>
          <p className="mt-0.5 text-xs text-stone-300">{title}</p>
          <p className="mt-0.5 text-[10px] text-stone-500">
            {count} of {total} papers found
          </p>
        </div>
      </div>
    </div>
  )
}
