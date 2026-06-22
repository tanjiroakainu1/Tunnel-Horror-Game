export const WALK_ZONES = [
  // Main tunnel
  { minX: -0.85, maxX: 0.85, minZ: -48, maxZ: 2.5 },

  // Junction 1 (early)
  { minX: -1.5, maxX: 1.5, minZ: -16, maxZ: -8 },

  // Ash Corridor
  { minX: -11, maxX: -0.9, minZ: -14.5, maxZ: -9.5 },
  { minX: -2.5, maxX: 0.85, minZ: -14, maxZ: -9 },

  // Red Maw
  { minX: 0.9, maxX: 12, minZ: -10.5, maxZ: -5.5 },
  { minX: -0.85, maxX: 2.5, minZ: -12, maxZ: -6 },

  // Junction 2 (mid)
  { minX: -1.5, maxX: 1.5, minZ: -26, maxZ: -14 },

  // Whisper Path
  { minX: -12, maxX: -0.9, minZ: -22.5, maxZ: -17.5 },
  { minX: -2.8, maxX: 0.85, minZ: -22.5, maxZ: -17.5 },

  // Forgotten Hall
  { minX: 0.9, maxX: 12, minZ: -26.5, maxZ: -21.5 },
  { minX: -0.85, maxX: 2.8, minZ: -26.5, maxZ: -21.5 },

  // Junction 3 (deep)
  { minX: -1.6, maxX: 1.6, minZ: -35, maxZ: -25 },

  // Bone Depth
  { minX: -15, maxX: -0.9, minZ: -28.5, maxZ: -23.5 },
  { minX: -2.5, maxX: 0.85, minZ: -28, maxZ: -24 },

  // Mirror Vault
  { minX: -13, maxX: -0.9, minZ: -34.5, maxZ: -29.5 },
  { minX: -2.5, maxX: 0.85, minZ: -34, maxZ: -30 },

  // Static Vein
  { minX: 0.9, maxX: 14, minZ: -38.5, maxZ: -33.5 },
  { minX: -0.85, maxX: 2.5, minZ: -38, maxZ: -34 },

  // Hollow Reach
  { minX: -0.85, maxX: 0.85, minZ: -44, maxZ: -27 },

  // Junction 4 (late)
  { minX: -1.7, maxX: 1.7, minZ: -44, maxZ: -37 },

  // Nursery Loop
  { minX: -11, maxX: -0.9, minZ: -42.5, maxZ: -37.5 },
  { minX: -2.6, maxX: 0.85, minZ: -42.5, maxZ: -38.5 },

  // Flooded Annex
  { minX: 0.9, maxX: 11, minZ: -46.5, maxZ: -41.5 },
  { minX: -0.85, maxX: 2.6, minZ: -46, maxZ: -42 },

  // House tunnel entrance (west from foyer)
  { minX: -10, maxX: -2.1, minZ: -52.5, maxZ: -47.5 },
  { minX: -2.5, maxX: 0.85, minZ: -52, maxZ: -46 },

  // Castle (east from foyer)
  { minX: 2.1, maxX: 3.5, minZ: -56, maxZ: -50 },
  { minX: 3.2, maxX: 15, minZ: -61, maxZ: -48 },
  { minX: 4, maxX: 14.5, minZ: -78, maxZ: -58 },

  // House foyer
  { minX: -2.2, maxX: 2.2, minZ: -58, maxZ: -44 },
  // Main hall
  { minX: -1.9, maxX: 1.9, minZ: -72, maxZ: -54 },
  // Dining room
  { minX: -7.5, maxX: -2.3, minZ: -66, maxZ: -54 },
  // Study
  { minX: 2.3, maxX: 7.5, minZ: -68, maxZ: -56 },
  // Living room
  { minX: -4, maxX: 4, minZ: -78, maxZ: -68 },
]

export const TUNNEL_END_Z = -48
export const HOUSE_ENTRY_Z = -46

export type Zone =
  | 'tunnel'
  | 'ash'
  | 'redmaw'
  | 'whisper'
  | 'forgotten'
  | 'bone'
  | 'mirror'
  | 'static'
  | 'hollow'
  | 'nursery'
  | 'flooded'
  | 'houseTunnel'
  | 'castle'
  | 'house'

export function canWalk(x: number, z: number, radius = 0.3) {
  return WALK_ZONES.some(
    (zone) =>
      x >= zone.minX + radius &&
      x <= zone.maxX - radius &&
      z >= zone.minZ + radius &&
      z <= zone.maxZ - radius,
  )
}

export function getZone(x: number, z: number): Zone {
  if (x < -2 && z > -44 && z < -36) return 'nursery'
  if (x > 2 && z > -48 && z < -40) return 'flooded'
  if (x < -2.2 && z > -54 && z < -46) return 'houseTunnel'
  if (x > 3 && z > -79 && z < -46) return 'castle'
  if (z < HOUSE_ENTRY_Z) return 'house'
  if (Math.abs(x) <= 0.9 && z < -27 && z > -44) return 'hollow'
  if (x < -2 && z > -40 && z < -32) return 'mirror'
  if (x > 2 && z > -40 && z < -32) return 'static'
  if (x < -2 && z > -30 && z < -22) return 'bone'
  if (x < -2 && z > -24 && z < -16) return 'whisper'
  if (x > 2 && z > -28 && z < -20) return 'forgotten'
  if (x < -2 && z > -16 && z < -8) return 'ash'
  if (x > 2 && z > -13 && z < -4) return 'redmaw'
  return 'tunnel'
}
