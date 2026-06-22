import * as THREE from 'three'
import { buildGhost } from './buildTunnel'
import { buildPaper, type StoryPaperObject } from './buildPapers'
import { signLabel } from './tunnelUtils'

const STONE = 0x3a3a42
const STONE_DARK = 0x2a2a32
const FLOOR = 0x2a2a30
const CEILING = 0x1a1a22
const CASTLE_H = 4.5
const WALL_T = 0.35

function wall(w: number, h: number, d: number, color = STONE) {
  return new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshLambertMaterial({ color }),
  )
}

function floor(w: number, d: number) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshLambertMaterial({ color: FLOOR }),
  )
  m.rotation.x = -Math.PI / 2
  return m
}

function torch(x: number, y: number, z: number, scene: THREE.Scene) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 6, 6),
      new THREE.MeshBasicMaterial({ color: 0xff6622 }),
    ),
  )
  scene.add(g)
}

export function buildCastle(
  scene: THREE.Scene,
  ghosts: THREE.Group[],
  papers: StoryPaperObject[],
) {
  // Castle gate arch (visible from house foyer)
  const gateL = wall(WALL_T, CASTLE_H, 2.5, STONE_DARK)
  gateL.position.set(3.2, CASTLE_H / 2, -52)
  scene.add(gateL)
  const gateR = wall(WALL_T, CASTLE_H, 2.5, STONE_DARK)
  gateR.position.set(5.8, CASTLE_H / 2, -52)
  scene.add(gateR)
  const gateTop = wall(3.2, 0.6, WALL_T, STONE_DARK)
  gateTop.position.set(4.5, CASTLE_H - 0.3, -52)
  scene.add(gateTop)

  signLabel(scene, 4.5, 2.8, -51.5, 0, 0x2a2a38)

  // Courtyard
  const courtFloor = floor(12, 12)
  courtFloor.position.set(9, 0, -54)
  scene.add(courtFloor)

  const courtCeil = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  courtCeil.rotation.x = Math.PI / 2
  courtCeil.position.set(9, CASTLE_H, -54)
  scene.add(courtCeil)

  const cBack = wall(12, CASTLE_H, WALL_T)
  cBack.position.set(9, CASTLE_H / 2, -60)
  scene.add(cBack)
  const cLeft = wall(WALL_T, CASTLE_H, 12)
  cLeft.position.set(3.2, CASTLE_H / 2, -54)
  scene.add(cLeft)
  const cRight = wall(WALL_T, CASTLE_H, 12)
  cRight.position.set(14.8, CASTLE_H / 2, -54)
  scene.add(cRight)

  torch(6, 2.5, -51, scene)
  torch(12, 2.5, -54, scene)

  // Pillars
  for (const z of [-51, -57]) {
    const pillar = wall(0.6, CASTLE_H, 0.6, STONE_DARK)
    pillar.position.set(7, CASTLE_H / 2, z)
    scene.add(pillar)
    const pillar2 = wall(0.6, CASTLE_H, 0.6, STONE_DARK)
    pillar2.position.set(11, CASTLE_H / 2, z)
    scene.add(pillar2)
  }

  // Great hall
  const hallFloor = floor(10, 18)
  hallFloor.position.set(9, 0, -68)
  scene.add(hallFloor)

  const hallCeil = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 18),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  hallCeil.rotation.x = Math.PI / 2
  hallCeil.position.set(9, CASTLE_H, -68)
  scene.add(hallCeil)

  const hLeft = wall(WALL_T, CASTLE_H, 18)
  hLeft.position.set(4.2, CASTLE_H / 2, -68)
  scene.add(hLeft)
  const hRight = wall(WALL_T, CASTLE_H, 18)
  hRight.position.set(13.8, CASTLE_H / 2, -68)
  scene.add(hRight)
  const hBack = wall(10, CASTLE_H, WALL_T)
  hBack.position.set(9, CASTLE_H / 2, -77)
  scene.add(hBack)

  // Throne
  const throne = wall(2, 1.8, 1, 0x1a1a20)
  throne.position.set(9, 0.9, -75)
  scene.add(throne)

  torch(9, 3, -65, scene)
  torch(9, 3, -72, scene)

  const castlePaper = buildPaper('castle-royal-decree', 12.5, 1.8, -67, -Math.PI / 2)
  papers.push(castlePaper)
  scene.add(castlePaper.group)

  const ghost = buildGhost(9, 0, -74, 1.3, true)
  ghosts.push(ghost)
  scene.add(ghost)
}
