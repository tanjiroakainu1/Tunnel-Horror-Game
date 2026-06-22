import * as THREE from 'three'
import { buildGhost, type FlickerLight } from './buildTunnel'
import { buildPaper, type StoryPaperObject } from './buildPapers'
import { buildCastle } from './buildCastle'
import { buildHouseTunnelEntrance } from './buildHouseTunnel'
import { signLabel } from './tunnelUtils'

const HOUSE_H = 3
const WALL_T = 0.2
const WALL = 0x2a2218
const FLOOR = 0x3a2a1a
const CEILING = 0x1a1410

function wall(w: number, h: number, d: number, color = WALL) {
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

function ceiling(w: number, d: number) {
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshLambertMaterial({ color: CEILING, side: THREE.DoubleSide }),
  )
  m.rotation.x = Math.PI / 2
  return m
}

function houseBulb(x: number, y: number, z: number, color: number) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.add(
    new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 6, 6),
      new THREE.MeshBasicMaterial({ color }),
    ),
  )
  return g
}

function portrait(x: number, y: number, z: number, rotY: number) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotY
  g.add(
    new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 1.1, 0.05),
      new THREE.MeshLambertMaterial({ color: 0x1a1008 }),
    ),
  )
  const eye = new THREE.MeshBasicMaterial({ color: 0xff0000 })
  const e1 = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), eye)
  e1.position.set(-0.1, 0.1, 0.04)
  g.add(e1)
  const e2 = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), eye)
  e2.position.set(0.1, 0.1, 0.04)
  g.add(e2)
  return g
}

export function buildHouse(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  ghosts: THREE.Group[],
  papers: StoryPaperObject[],
) {
  const entryZ = -52

  // House lights — warmer than tunnel
  scene.add(houseBulb(0, 2.7, -50, 0xffaa66))
  scene.add(houseBulb(0, 2.7, -60, 0xcc8844))
  scene.add(houseBulb(0, 2.7, -70, 0xff6633))

  // Fireplace glow — mesh only; flashlight handles nearby lighting
  const fireMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.8, 0.4),
    new THREE.MeshBasicMaterial({ color: 0xff2200 }),
  )
  fireMesh.position.set(0, 0.5, -74)
  scene.add(fireMesh)

  // ── Foyer (tunnel opens here) ──
  const foyerFloor = floor(5, 8)
  foyerFloor.position.set(0, 0, entryZ)
  scene.add(foyerFloor)

  const foyerCeil = ceiling(5, 8)
  foyerCeil.position.set(0, HOUSE_H, entryZ)
  scene.add(foyerCeil)

  // Doorway frame (tunnel mouth into house)
  const lintel = wall(3, 0.4, WALL_T, 0x1a1008)
  lintel.position.set(0, HOUSE_H - 0.2, -46)
  scene.add(lintel)
  const jambL = wall(WALL_T, HOUSE_H, WALL_T, 0x1a1008)
  jambL.position.set(-1.1, HOUSE_H / 2, -46)
  scene.add(jambL)
  const jambR = wall(WALL_T, HOUSE_H, WALL_T, 0x1a1008)
  jambR.position.set(1.1, HOUSE_H / 2, -46)
  scene.add(jambR)

  // Foyer side walls — with openings for House Tunnel (west) and Castle (east)
  const fLeftFront = wall(WALL_T, HOUSE_H, 3)
  fLeftFront.position.set(-2.6, HOUSE_H / 2, entryZ + 2.5)
  scene.add(fLeftFront)
  const fLeftBack = wall(WALL_T, HOUSE_H, 3)
  fLeftBack.position.set(-2.6, HOUSE_H / 2, entryZ - 2.5)
  scene.add(fLeftBack)

  const fRightFront = wall(WALL_T, HOUSE_H, 3)
  fRightFront.position.set(2.6, HOUSE_H / 2, entryZ + 2.5)
  scene.add(fRightFront)
  const fRightBack = wall(WALL_T, HOUSE_H, 3)
  fRightBack.position.set(2.6, HOUSE_H / 2, entryZ - 2.5)
  scene.add(fRightBack)

  // Foyer fork signs — two ways from the entrance hall
  signLabel(scene, -2.15, 1.9, -51, Math.PI / 2, 0x2a2018)
  signLabel(scene, 2.15, 1.9, -51, -Math.PI / 2, 0x2a2a38)

  buildHouseTunnelEntrance(scene, flickerLights, ghosts, papers)
  buildCastle(scene, ghosts, papers)

  // ── Main hall ──
  const hallFloor = floor(4.2, 20)
  hallFloor.position.set(0, 0, -63)
  scene.add(hallFloor)

  const hallCeil = ceiling(4.2, 20)
  hallCeil.position.set(0, HOUSE_H, -63)
  scene.add(hallCeil)

  const hLeft = wall(WALL_T, HOUSE_H, 20)
  hLeft.position.set(-2.1, HOUSE_H / 2, -63)
  scene.add(hLeft)
  const hRight = wall(WALL_T, HOUSE_H, 20)
  hRight.position.set(2.1, HOUSE_H / 2, -63)
  scene.add(hRight)

  // Hallway portraits
  scene.add(portrait(-2.05, 1.8, -55, Math.PI / 2))
  scene.add(portrait(2.05, 1.8, -62, -Math.PI / 2))
  scene.add(portrait(-2.05, 1.8, -68, Math.PI / 2))

  // ── Dining room (left) ──
  const dFloor = floor(6, 10)
  dFloor.position.set(-5, 0, -60)
  scene.add(dFloor)
  const dCeil = ceiling(6, 10)
  dCeil.position.set(-5, HOUSE_H, -60)
  scene.add(dCeil)
  const dBack = wall(6, HOUSE_H, WALL_T)
  dBack.position.set(-5, HOUSE_H / 2, -65)
  scene.add(dBack)
  const dLeft = wall(WALL_T, HOUSE_H, 10)
  dLeft.position.set(-8.1, HOUSE_H / 2, -60)
  scene.add(dLeft)
  const dDiv1 = wall(WALL_T, HOUSE_H, 4)
  dDiv1.position.set(-2.1, HOUSE_H / 2, -57)
  scene.add(dDiv1)
  const dDiv2 = wall(WALL_T, HOUSE_H, 4)
  dDiv2.position.set(-2.1, HOUSE_H / 2, -63)
  scene.add(dDiv2)

  const table = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.08, 1),
    new THREE.MeshLambertMaterial({ color: 0x2a1a0a }),
  )
  table.position.set(-5, 0.75, -60)
  scene.add(table)

  // ── Study (right) ──
  const sFloor = floor(6, 10)
  sFloor.position.set(5, 0, -62)
  scene.add(sFloor)
  const sCeil = ceiling(6, 10)
  sCeil.position.set(5, HOUSE_H, -62)
  scene.add(sCeil)
  const sBack = wall(6, HOUSE_H, WALL_T)
  sBack.position.set(5, HOUSE_H / 2, -67)
  scene.add(sBack)
  const sRight = wall(WALL_T, HOUSE_H, 10)
  sRight.position.set(8.1, HOUSE_H / 2, -62)
  scene.add(sRight)
  const sDiv = wall(WALL_T, HOUSE_H, 5)
  sDiv.position.set(2.1, HOUSE_H / 2, -60)
  scene.add(sDiv)

  const bookshelf = wall(1.2, 2, 0.35, 0x1a1008)
  bookshelf.position.set(7.5, 1, -62)
  scene.add(bookshelf)

  // ── Living room (back) ──
  const lFloor = floor(8.5, 6)
  lFloor.position.set(0, 0, -74)
  scene.add(lFloor)
  const lCeil = ceiling(8.5, 6)
  lCeil.position.set(0, HOUSE_H, -74)
  scene.add(lCeil)
  const lBack = wall(8.5, HOUSE_H, WALL_T)
  lBack.position.set(0, HOUSE_H / 2, -77)
  scene.add(lBack)
  const lLeft = wall(WALL_T, HOUSE_H, 6)
  lLeft.position.set(-4.3, HOUSE_H / 2, -74)
  scene.add(lLeft)
  const lRight = wall(WALL_T, HOUSE_H, 6)
  lRight.position.set(4.3, HOUSE_H / 2, -74)
  scene.add(lRight)

  const mantle = wall(2.2, 1.2, 0.5, 0x1a1410)
  mantle.position.set(0, 0.8, -76.5)
  scene.add(mantle)

  // Blood in house
  const stain = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 10),
    new THREE.MeshBasicMaterial({ color: 0x5a0808, transparent: true, opacity: 0.9 }),
  )
  stain.rotation.x = -Math.PI / 2
  stain.position.set(0.5, 0.02, -58)
  scene.add(stain)

  // House story papers
  const momNote = buildPaper('house-mother-note', -2.05, 1.5, -54, Math.PI / 2)
  papers.push(momNote)
  scene.add(momNote.group)

  const familyPhoto = buildPaper('foyer-family-photo', 1.95, 1.45, -51.5, -Math.PI / 2)
  papers.push(familyPhoto)
  scene.add(familyPhoto.group)

  const confession = buildPaper('study-confession', 6.9, 1.35, -60.5, -Math.PI / 2)
  papers.push(confession)
  scene.add(confession.group)

  const truth = buildPaper('house-truth', 0.6, 1.1, -75.5, Math.PI)
  papers.push(truth)
  scene.add(truth.group)

  // House ghosts — waiting inside
  const hg1 = buildGhost(-0.5, 0, -54, 1.1, true)
  ghosts.push(hg1)
  scene.add(hg1)

  const hg2 = buildGhost(-5, 0, -60, 1, true)
  ghosts.push(hg2)
  scene.add(hg2)

  const hg3 = buildGhost(5.5, 0, -63, 0.9, true)
  ghosts.push(hg3)
  scene.add(hg3)

  const hg4 = buildGhost(0, 0, -73, 1.5, true)
  ghosts.push(hg4)
  scene.add(hg4)
}
