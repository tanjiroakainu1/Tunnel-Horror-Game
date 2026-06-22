import { memo } from 'react'
import { MAP_REGIONS, gameToMap, getRegionLabel } from '../../lib/worldMap'
import type { Zone } from '../../three/worldBounds'

type WorldMapProps = {
  zone: Zone
  playerX: number
  playerZ: number
  compact?: boolean
}

function WorldMap({ zone, playerX, playerZ, compact = false }: WorldMapProps) {
  const { mapX, mapY } = gameToMap(playerX, playerZ)

  return (
    <div className="game-panel rounded-md border border-red-950/50 bg-black/75 p-1.5 backdrop-blur-sm sm:p-2">
      <p className="mb-1 text-[8px] tracking-[0.18em] text-red-900/80 uppercase sm:text-[9px]">
        Area Map
      </p>
      <div
        className={[
          'relative overflow-hidden rounded border border-stone-800/80 bg-[#0a0806]',
          compact ? 'h-16 w-24 sm:h-20 sm:w-28' : 'h-20 w-28 sm:h-28 sm:w-36 md:h-32 md:w-40',
        ].join(' ')}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
          {MAP_REGIONS.map((region) => (
            <rect
              key={region.id}
              x={region.x}
              y={region.y}
              width={region.w}
              height={region.h}
              fill={region.color}
              stroke={region.id === zone ? '#ffaa44' : '#1a1410'}
              strokeWidth={region.id === zone ? 1.2 : 0.4}
              opacity={region.id === zone ? 0.95 : 0.55}
              rx={0.8}
            />
          ))}
          <circle cx={mapX} cy={mapY} r={2.2} fill="#ffdd88" stroke="#ff6600" strokeWidth={0.8} />
        </svg>
      </div>
      <p className="mt-1 text-[9px] text-amber-400/90 sm:text-[10px]">
        <span className="text-stone-500">Here: </span>
        <span className="text-amber-300">{getRegionLabel(zone)}</span>
      </p>
    </div>
  )
}

export default memo(WorldMap)
