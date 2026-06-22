import type * as THREE from 'three'
import type { FlickerLight } from './buildTunnel'
import { buildMysteryTunnels } from './buildMysteryTunnels'

export function buildBranchTunnels(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  ghosts: THREE.Group[],
) {
  buildMysteryTunnels(scene, flickerLights, ghosts)
}
