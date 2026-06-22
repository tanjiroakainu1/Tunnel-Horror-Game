import type { Zone } from '../three/worldBounds'

export type MapRegion = {
  id: Zone
  label: string
  x: number
  y: number
  w: number
  h: number
  color: string
}

/** Top-down map layout (0–100 coords). Z increases downward. */
export const MAP_REGIONS: MapRegion[] = [
  { id: 'tunnel', label: 'Tunnel', x: 42, y: 4, w: 16, h: 52, color: '#5a3020' },
  { id: 'ash', label: 'Ash', x: 8, y: 10, w: 22, h: 8, color: '#4a2010' },
  { id: 'redmaw', label: 'Red Maw', x: 70, y: 6, w: 24, h: 8, color: '#5a1010' },
  { id: 'whisper', label: 'Whisper', x: 6, y: 22, w: 24, h: 8, color: '#203050' },
  { id: 'forgotten', label: 'Forgotten', x: 70, y: 24, w: 24, h: 8, color: '#503020' },
  { id: 'bone', label: 'Bone', x: 4, y: 30, w: 26, h: 8, color: '#3a3a30' },
  { id: 'mirror', label: 'Mirror', x: 4, y: 38, w: 26, h: 8, color: '#283848' },
  { id: 'static', label: 'Static', x: 72, y: 40, w: 24, h: 8, color: '#204030' },
  { id: 'hollow', label: 'Hollow', x: 40, y: 42, w: 20, h: 14, color: '#301030' },
  { id: 'nursery', label: 'Nursery', x: 8, y: 46, w: 22, h: 8, color: '#402040' },
  { id: 'flooded', label: 'Flooded', x: 70, y: 48, w: 24, h: 8, color: '#103050' },
  { id: 'houseTunnel', label: 'House Tunnel', x: 14, y: 54, w: 20, h: 8, color: '#3a2818' },
  { id: 'house', label: 'House', x: 36, y: 54, w: 28, h: 28, color: '#4a3828' },
  { id: 'castle', label: 'Castle', x: 68, y: 54, w: 28, h: 32, color: '#383840' },
]

const GAME_X_MIN = -16
const GAME_X_MAX = 16
const GAME_Z_MAX = 2
const GAME_Z_MIN = -80

export function gameToMap(x: number, z: number) {
  const mapX = ((x - GAME_X_MIN) / (GAME_X_MAX - GAME_X_MIN)) * 100
  const mapY = ((GAME_Z_MAX - z) / (GAME_Z_MAX - GAME_Z_MIN)) * 100
  return {
    mapX: Math.max(2, Math.min(98, mapX)),
    mapY: Math.max(2, Math.min(98, mapY)),
  }
}

export function getRegionLabel(zone: Zone) {
  return MAP_REGIONS.find((r) => r.id === zone)?.label ?? zone
}
