import * as THREE from 'three'
import type { FlickerLight } from './buildTunnel'
import { buildGhost } from './buildTunnel'

export const TUNNEL_W = 2.2
export const TUNNEL_H = 2.6
const WALL = 0x1a1410
const FLOOR = 0x100e0c
const CEILING = 0x0a0806
const WALL_T = 0.15

export function tunnelWall(w: number, h: number, d: number, color = WALL) {
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color }),
  )
}

export function flickerBulb(
  scene: THREE.Scene,
  x: number,
  y: number,
  z: number,
  color: number,
  intensity: number,
  flickerLights: FlickerLight[],
  deadChance = 0.06,
) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  const light = new THREE.PointLight(color, intensity, 7, 2)
  g.add(light)
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 8, 8),
      new THREE.MeshBasicMaterial({ color }),
    ),
  )
  flickerLights.push({ light, base: intensity, speed: 4, deadChance })
  scene.add(g)
  return g
}

export function signLabel(
  scene: THREE.Scene,
  x: number,
  y: number,
  z: number,
  rotY: number,
  color: number,
) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotY
  g.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(0.9, 0.35),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }),
    ),
  )
  const arrow = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.2, 4),
    new THREE.MeshBasicMaterial({ color: 0xff2200 }),
  )
  arrow.rotation.z = Math.PI / 2
  arrow.position.set(rotY > 0 ? 0.5 : -0.5, 0, 0.02)
  g.add(arrow)
  scene.add(g)
}

/** Side tunnel running along the X axis */
export function buildSideTunnel(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  ghosts: THREE.Group[],
  startX: number,
  endX: number,
  centerZ: number,
  color: number,
  floorColor = FLOOR,
  wallColor = WALL,
) {
  const length = Math.abs(endX - startX)
  const midX = (startX + endX) / 2
  const dir = endX > startX ? 1 : -1

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(length, TUNNEL_W),
    new THREE.MeshLambertMaterial({ color: floorColor }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.rotation.z = Math.PI / 2
  floor.position.set(midX, 0, centerZ)
  scene.add(floor)

  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(length, TUNNEL_W),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  ceil.rotation.x = Math.PI / 2
  ceil.rotation.z = Math.PI / 2
  ceil.position.set(midX, TUNNEL_H, centerZ)
  scene.add(ceil)

  const north = tunnelWall(length, TUNNEL_H, WALL_T, wallColor)
  north.position.set(midX, TUNNEL_H / 2, centerZ - TUNNEL_W / 2 - WALL_T / 2)
  scene.add(north)

  const south = tunnelWall(length, TUNNEL_H, WALL_T, wallColor)
  south.position.set(midX, TUNNEL_H / 2, centerZ + TUNNEL_W / 2 + WALL_T / 2)
  scene.add(south)

  const endWall = tunnelWall(WALL_T, TUNNEL_H, TUNNEL_W + 0.3, 0x120e0a)
  endWall.position.set(endX + dir * WALL_T / 2, TUNNEL_H / 2, centerZ)
  scene.add(endWall)

  flickerBulb(
    scene,
    startX + dir * length * 0.45,
    TUNNEL_H - 0.15,
    centerZ,
    color,
    5,
    flickerLights,
  )

  const ghost = buildGhost(endX - dir * 1.2, 0, centerZ, 0.95, true)
  ghosts.push(ghost)
  scene.add(ghost)
}

/** Forward spur running along -Z */
export function buildForwardSpur(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  ghosts: THREE.Group[],
  centerX: number,
  startZ: number,
  endZ: number,
  color: number,
  floorColor = FLOOR,
) {
  const length = Math.abs(endZ - startZ)
  const midZ = (startZ + endZ) / 2

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(TUNNEL_W, length),
    new THREE.MeshLambertMaterial({ color: floorColor }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(centerX, 0, midZ)
  scene.add(floor)

  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(TUNNEL_W, length),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  ceil.rotation.x = Math.PI / 2
  ceil.position.set(centerX, TUNNEL_H, midZ)
  scene.add(ceil)

  const left = tunnelWall(WALL_T, TUNNEL_H, length)
  left.position.set(centerX - TUNNEL_W / 2 - WALL_T / 2, TUNNEL_H / 2, midZ)
  scene.add(left)

  const right = tunnelWall(WALL_T, TUNNEL_H, length)
  right.position.set(centerX + TUNNEL_W / 2 + WALL_T / 2, TUNNEL_H / 2, midZ)
  scene.add(right)

  const endWall = tunnelWall(TUNNEL_W + 0.3, TUNNEL_H, WALL_T, 0x120e0a)
  endWall.position.set(centerX, TUNNEL_H / 2, endZ - WALL_T / 2)
  scene.add(endWall)

  flickerBulb(scene, centerX, TUNNEL_H - 0.15, midZ + 2, color, 4, flickerLights, 0.1)

  const ghost = buildGhost(centerX, 0, endZ + 1.5, 1.1, true)
  ghosts.push(ghost)
  scene.add(ghost)
}

export function buildJunction(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  x: number,
  z: number,
  width: number,
  depth: number,
) {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshLambertMaterial({ color: FLOOR }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(x, 0, z)
  scene.add(floor)

  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  ceil.rotation.x = Math.PI / 2
  ceil.position.set(x, TUNNEL_H, z)
  scene.add(ceil)

  flickerBulb(scene, x, TUNNEL_H - 0.15, z, 0xff4422, 7, flickerLights)
}
