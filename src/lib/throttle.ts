export function throttle<T extends (...args: never[]) => void>(fn: T, ms: number): T {
  let last = 0
  let timer: ReturnType<typeof setTimeout> | null = null
  let latestArgs: Parameters<T> | null = null

  return ((...args: Parameters<T>) => {
    latestArgs = args
    const now = Date.now()
    const remaining = ms - (now - last)

    if (remaining <= 0) {
      last = now
      fn(...args)
      latestArgs = null
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      return
    }

    if (!timer) {
      timer = setTimeout(() => {
        last = Date.now()
        timer = null
        if (latestArgs) fn(...latestArgs)
        latestArgs = null
      }, remaining)
    }
  }) as T
}
