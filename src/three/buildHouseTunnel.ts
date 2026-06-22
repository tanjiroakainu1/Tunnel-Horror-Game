import * as THREE from 'three'
import type { FlickerLight } from './buildTunnel'
import { buildGhost } from './buildTunnel'
import { buildPaper, type StoryPaperObject } from './buildPapers'
import { flickerBulb, signLabel, TUNNEL_H, TUNNEL_W, tunnelWall } from './tunnelUtils'

const WALL = 0x1a1410
const FLOOR = 0x100e0c
const CEILING = 0x0a0806
const WALL_T = 0.15

export function buildHouseTunnelEntrance(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  ghosts: THREE.Group[],
  papers: StoryPaperObject[],
) {
  const centerZ = -50

  // Arch from house foyer (west side)
  const jambL = tunnelWall(WALL_T, TUNNEL_H + 0.8, WALL_T, 0x2a2218)
  jambL.position.set(-2.35, (TUNNEL_H + 0.8) / 2, -52)
  scene.add(jambL)
  const jambR = tunnelWall(WALL_T, TUNNEL_H + 0.8, WALL_T, 0x2a2218)
  jambR.position.set(-2.35, (TUNNEL_H + 0.8) / 2, -48)
  scene.add(jambR)
  const lintel = tunnelWall(WALL_T, 0.5, 4.5, 0x2a2218)
  lintel.position.set(-2.35, TUNNEL_H + 0.5, -50)
  scene.add(lintel)

  signLabel(scene, -2.5, 2.2, -50, Math.PI / 2, 0x2a2018)

  // Side tunnel west from house
  const length = 7
  const midX = -5.5

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(length, TUNNEL_W),
    new THREE.MeshLambertMaterial({ color: FLOOR }),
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

  const north = tunnelWall(length, TUNNEL_H, WALL_T, WALL)
  north.position.set(midX, TUNNEL_H / 2, centerZ - TUNNEL_W / 2 - WALL_T / 2)
  scene.add(north)

  const south = tunnelWall(length, TUNNEL_H, WALL_T, WALL)
  south.position.set(midX, TUNNEL_H / 2, centerZ + TUNNEL_W / 2 + WALL_T / 2)
  scene.add(south)

  const endWall = tunnelWall(WALL_T, TUNNEL_H, TUNNEL_W + 0.3, 0x120e0a)
  endWall.position.set(-9.2, TUNNEL_H / 2, centerZ)
  scene.add(endWall)

  // Connect back toward main tunnel mouth
  const connector = new THREE.Mesh(
    new THREE.PlaneGeometry(3, 4),
    new THREE.MeshLambertMaterial({ color: FLOOR }),
  )
  connector.rotation.x = -Math.PI / 2
  connector.position.set(-1.8, 0, -47)
  scene.add(connector)

  flickerBulb(scene, -7, TUNNEL_H - 0.15, centerZ, 0xffaa55, 6, flickerLights, 0.05)
  flickerBulb(scene, -1.5, TUNNEL_H - 0.1, -47, 0xff6633, 5, flickerLights, 0.04)

  const paper = buildPaper('house-tunnel-plans', -8.5, 1.4, -50.2, 0)
  papers.push(paper)
  scene.add(paper.group)

  const ghost = buildGhost(-8.5, 0, -50, 1, true)
  ghosts.push(ghost)
  scene.add(ghost)
}
