import * as THREE from 'three'
import { buildHouse } from './buildHouse'
import { buildBranchTunnels } from './buildBranchTunnels'
import { buildPaper, type StoryPaperObject } from './buildPapers'

const WALL = 0x1a1410
const FLOOR = 0x100e0c
const CEILING = 0x0a0806
export const TUNNEL_W = 2.2
const TUNNEL_H = 2.6
export const TUNNEL_L = 48
const WALL_T = 0.15

export type FlickerLight = {
  light: THREE.PointLight
  base: number
  speed: number
  deadChance: number
}

export type WorldScene = {
  flickerLights: FlickerLight[]
  ghosts: THREE.Group[]
  papers: StoryPaperObject[]
}

function wall(w: number, h: number, d: number, color = WALL) {
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color }),
  )
}

export function buildGhost(x: number, y: number, z: number, scale = 1, evil = false) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.scale.setScalar(scale)

  const bodyColor = evil ? 0x8899aa : 0x99bbdd
  const body = new THREE.MeshBasicMaterial({
    color: bodyColor,
    transparent: true,
    opacity: evil ? 0.7 : 0.55,
  })
  const eyeColor = evil ? 0xff0000 : 0x00ffaa
  const eye = new THREE.MeshBasicMaterial({ color: eyeColor })

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), body)
  head.position.y = 1.45
  g.add(head)

  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), eye)
  eyeL.position.set(-0.08, 1.48, 0.18)
  g.add(eyeL)

  const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), eye)
  eyeR.position.set(0.08, 1.48, 0.18)
  g.add(eyeR)

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.5, 5, 10), body)
  torso.position.y = 0.95
  g.add(torso)

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.75, 7, 1, true), body)
  tail.position.y = 0.45
  g.add(tail)

  return g
}

function flickerBulb(
  x: number,
  y: number,
  z: number,
  color: number,
  intensity: number,
  speed: number,
  deadChance: number,
): { group: THREE.Group; entry: FlickerLight } {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  const light = new THREE.PointLight(color, intensity, 7, 2)
  g.add(light)
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 8, 8),
      new THREE.MeshBasicMaterial({ color }),
    ),
  )
  const wire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003, 0.003, 0.5, 4),
    new THREE.MeshBasicMaterial({ color: 0x111111 }),
  )
  wire.position.y = 0.25
  g.add(wire)
  return { group: g, entry: { light, base: intensity, speed, deadChance } }
}

function bloodStain(x: number, z: number, scale = 1) {
  const m = new THREE.Mesh(
    new THREE.CircleGeometry(0.4 * scale, 10),
    new THREE.MeshBasicMaterial({ color: 0x4a0808, transparent: true, opacity: 0.85 }),
  )
  m.rotation.x = -Math.PI / 2
  m.position.set(x, 0.02, z)
  return m
}

function cobweb(x: number, y: number, z: number) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  for (let i = 0; i < 6; i++) {
    const line = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 0.002, 0.002),
      new THREE.MeshBasicMaterial({ color: 0x666666, transparent: true, opacity: 0.3 }),
    )
    line.rotation.z = (i / 6) * Math.PI * 0.5
    line.position.set(Math.cos(line.rotation.z) * 0.3, Math.sin(line.rotation.z) * 0.3, 0)
    g.add(line)
  }
  return g
}

function buildTunnelSection(scene: THREE.Scene, flickerLights: FlickerLight[], ghosts: THREE.Group[]) {
  const midZ = -TUNNEL_L / 2 + 2

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(TUNNEL_W, TUNNEL_L),
    new THREE.MeshLambertMaterial({ color: FLOOR }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0, midZ)
  scene.add(floor)

  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(TUNNEL_W, TUNNEL_L),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  ceil.rotation.x = Math.PI / 2
  ceil.position.set(0, TUNNEL_H, midZ)
  scene.add(ceil)

  const left = wall(WALL_T, TUNNEL_H, TUNNEL_L)
  left.position.set(-TUNNEL_W / 2 - WALL_T / 2, TUNNEL_H / 2, midZ)
  scene.add(left)

  const right = wall(WALL_T, TUNNEL_H, TUNNEL_L)
  right.position.set(TUNNEL_W / 2 + WALL_T / 2, TUNNEL_H / 2, midZ)
  scene.add(right)

  // Entry arch
  const arch = wall(TUNNEL_W + 0.3, TUNNEL_H, 0.2, 0x120e0a)
  arch.position.set(0, TUNNEL_H / 2, 3)
  scene.add(arch)

  // Tunnel opens into house — no end wall
  const bulbData: [number, number, number, number][] = [
    [6, 0xffaa44, 6, 0.02],
    [14, 0xcc8833, 5, 0.04],
    [22, 0xaa6622, 4, 0.06],
    [30, 0xff4422, 5, 0.05],
    [38, 0x883311, 3, 0.08],
    [44, 0xff0000, 6, 0.03],
  ]
  for (const [z, color, intensity, dead] of bulbData) {
    const b = flickerBulb(0, TUNNEL_H - 0.15, -z, color, intensity, 3 + dead * 20, dead)
    scene.add(b.group)
    flickerLights.push(b.entry)
  }

  for (const z of [-10, -26]) {
    const pillar = wall(0.5, TUNNEL_H, 0.5, 0x151008)
    pillar.position.set(0.55, TUNNEL_H / 2, z)
    scene.add(pillar)
  }

  for (const [x, z, s] of [
    [0.5, -3, 0.7],
    [-0.6, -11, 1],
    [0.4, -19, 0.5],
    [-0.3, -33, 0.9],
    [0.6, -40, 0.6],
  ] as [number, number, number][]) {
    scene.add(bloodStain(x, z, s))
  }

  scene.add(cobweb(-TUNNEL_W / 2 + 0.05, TUNNEL_H - 0.1, -2))
  scene.add(cobweb(TUNNEL_W / 2 - 0.05, TUNNEL_H - 0.1, -15))
  scene.add(cobweb(-TUNNEL_W / 2 + 0.05, TUNNEL_H - 0.1, -30))

  // Tunnel ghosts
  const g1 = buildGhost(0, 0, -5, 1.2)
  ghosts.push(g1)
  scene.add(g1)

  const g2 = buildGhost(-0.5, 0, -18, 1, true)
  ghosts.push(g2)
  scene.add(g2)

  const g3 = buildGhost(0.4, 0, -34, 1.1, true)
  ghosts.push(g3)
  scene.add(g3)
}

export function buildWorld(scene: THREE.Scene): WorldScene {
  const flickerLights: FlickerLight[] = []
  const ghosts: THREE.Group[] = []
  const papers: StoryPaperObject[] = []

  scene.add(new THREE.AmbientLight(0x1a1008, 0.3))

  buildTunnelSection(scene, flickerLights, ghosts)
  buildBranchTunnels(scene, flickerLights, ghosts)

  // Story papers — tunnel & branches
  const paperSpots: [string, number, number, number, number][] = [
    ['missing-poster', -1.05, 1.4, -4, Math.PI / 2],
    ['junction-scratch', 1.05, 1.5, -19, -Math.PI / 2],
    ['whisper-drawing', -10.8, 1.3, -20.2, 0],
    ['whisper-diary', -9.5, 0.55, -19.8, Math.PI / 2],
    ['forgotten-news', 9.2, 1.35, -24, -Math.PI / 2],
    ['forgotten-report', 10.7, 0.6, -23.8, Math.PI],
    ['ash-corridor-note', -8.8, 1.3, -12, Math.PI / 2],
    ['red-maw-warning', 10.2, 1.45, -8, -Math.PI / 2],
    ['bone-depth-tag', -13.2, 0.65, -26, 0],
    ['mirror-vault-inscription', -11.5, 1.55, -32, Math.PI / 2],
    ['static-vein-transcript', 12.2, 1.25, -36, -Math.PI / 2],
    ['hollow-reach-map', 1.05, 1.35, -41, -Math.PI / 2],
    ['nursery-loop-lullaby', -9.2, 1.35, -40, Math.PI / 2],
    ['flooded-annex-ledger', 9.2, 1.3, -44, -Math.PI / 2],
  ]
  for (const [id, x, y, z, rotY] of paperSpots) {
    const p = buildPaper(id, x, y, z, rotY)
    papers.push(p)
    scene.add(p.group)
  }

  buildHouse(scene, flickerLights, ghosts, papers)

  return { flickerLights, ghosts, papers }
}
