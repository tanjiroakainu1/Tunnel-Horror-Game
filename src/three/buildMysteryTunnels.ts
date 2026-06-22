import * as THREE from 'three'
import type { FlickerLight } from './buildTunnel'
import {
  buildForwardSpur,
  buildJunction,
  buildSideTunnel,
  flickerBulb,
  signLabel,
  TUNNEL_H,
} from './tunnelUtils'

function ashProps(scene: THREE.Scene, x: number, z: number) {
  const soot = new THREE.Mesh(
    new THREE.CircleGeometry(0.5, 8),
    new THREE.MeshBasicMaterial({ color: 0x1a1a1a, transparent: true, opacity: 0.7 }),
  )
  soot.rotation.x = -Math.PI / 2
  soot.position.set(x, 0.02, z)
  scene.add(soot)

  const toy = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.15, 0.15),
    new THREE.MeshLambertMaterial({ color: 0x3a2020 }),
  )
  toy.position.set(x, 0.08, z)
  scene.add(toy)
}

function mirrorPanel(scene: THREE.Scene, x: number, y: number, z: number, rotY: number) {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotY
  g.add(
    new THREE.Mesh(
      new THREE.PlaneGeometry(0.7, 1.2),
      new THREE.MeshBasicMaterial({ color: 0x8899aa, transparent: true, opacity: 0.35 }),
    ),
  )
  scene.add(g)
}

function bonePile(scene: THREE.Scene, x: number, z: number) {
  for (let i = 0; i < 5; i++) {
    const bone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.025, 0.35, 5),
      new THREE.MeshLambertMaterial({ color: 0xc8b8a0 }),
    )
    bone.rotation.z = (i / 5) * Math.PI
    bone.position.set(x + (i - 2) * 0.08, 0.05, z)
    scene.add(bone)
  }
}

function staticPipes(scene: THREE.Scene, x: number, z: number) {
  const pipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 2, 6),
    new THREE.MeshLambertMaterial({ color: 0x2a2a2a }),
  )
  pipe.rotation.z = Math.PI / 2
  pipe.position.set(x, 1.8, z)
  scene.add(pipe)
}

function toyCrib(scene: THREE.Scene, x: number, z: number) {
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.35, 1),
    new THREE.MeshLambertMaterial({ color: 0x4a3424 }),
  )
  frame.position.set(x, 0.18, z)
  scene.add(frame)
}

function puddle(scene: THREE.Scene, x: number, z: number, scale = 1) {
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(0.45 * scale, 12),
    new THREE.MeshBasicMaterial({ color: 0x224466, transparent: true, opacity: 0.7 }),
  )
  water.rotation.x = -Math.PI / 2
  water.position.set(x, 0.02, z)
  scene.add(water)
}

export function buildMysteryTunnels(
  scene: THREE.Scene,
  flickerLights: FlickerLight[],
  ghosts: THREE.Group[],
) {
  // ── Junction 1 (early fork) ──
  buildJunction(scene, flickerLights, 0, -12, 3.4, 8)

  signLabel(scene, -1.35, 1.6, -10, Math.PI / 2, 0x2a1810)
  signLabel(scene, 1.35, 1.6, -14, -Math.PI / 2, 0x2a1010)

  // Ash Corridor — burned, early west
  buildSideTunnel(scene, flickerLights, ghosts, -1.2, -10, -12, 0xaa4422, 0x1a1008, 0x1a1410)
  ashProps(scene, -7, -12)
  ashProps(scene, -5.5, -11.5)

  // Red Maw — deep red, early east
  buildSideTunnel(scene, flickerLights, ghosts, 1.2, 11, -8, 0xff1100, 0x1a0808, 0x1a0808)
  flickerBulb(scene, 7, TUNNEL_H - 0.15, -8, 0xff0000, 8, flickerLights, 0.12)

  // ── Junction 2 (mid fork) ──
  buildJunction(scene, flickerLights, 0, -20, 3.4, 12)
  signLabel(scene, -1.35, 1.6, -18, Math.PI / 2, 0x1a1a2a)
  signLabel(scene, 1.35, 1.6, -22, -Math.PI / 2, 0x2a1a10)

  // Whisper Path — west
  buildSideTunnel(scene, flickerLights, ghosts, -1.2, -11, -20, 0x4488ff)

  // Forgotten Hall — east
  buildSideTunnel(scene, flickerLights, ghosts, 1.2, 11, -24, 0xff6633)

  // ── Junction 3 (deep fork) ──
  buildJunction(scene, flickerLights, 0, -30, 3.6, 10)
  signLabel(scene, -1.4, 1.6, -28, Math.PI / 2, 0x1a2030)
  signLabel(scene, 1.4, 1.6, -32, -Math.PI / 2, 0x2a2a1a)
  signLabel(scene, 0, 1.7, -33, 0, 0x1a1018)

  // Bone Depth — west, skeletal
  buildSideTunnel(scene, flickerLights, ghosts, -1.2, -14, -26, 0x99aa88, 0x1a1814, 0x1a1814)
  bonePile(scene, -12, -26)
  bonePile(scene, -10, -25.5)

  // Mirror Vault — west, deeper
  buildSideTunnel(scene, flickerLights, ghosts, -1.2, -12, -32, 0x6688cc, 0x101418, 0x101820)
  mirrorPanel(scene, -11.5, 1.5, -32, 0)
  mirrorPanel(scene, -8, 1.5, -31.5, Math.PI / 2)

  // Static Vein — east, radio static
  buildSideTunnel(scene, flickerLights, ghosts, 1.2, 13, -36, 0x44ff88, 0x0a100a, 0x0a100a)
  staticPipes(scene, 8, -36)
  flickerBulb(scene, 10, TUNNEL_H - 0.15, -36, 0x44ff88, 6, flickerLights, 0.15)

  // Hollow Reach — forward spur into the dark
  buildForwardSpur(scene, flickerLights, ghosts, 0, -28, -43, 0x330044, 0x0a060c)
  const shrine = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.6, 0.4),
    new THREE.MeshLambertMaterial({ color: 0x2a1a2a }),
  )
  shrine.position.set(0, 0.3, -42)
  scene.add(shrine)

  // ── Junction 4 (late fork near house) ──
  buildJunction(scene, flickerLights, 0, -40, 3.8, 8)
  signLabel(scene, -1.45, 1.6, -39, Math.PI / 2, 0x2a1820)
  signLabel(scene, 1.45, 1.6, -41, -Math.PI / 2, 0x102030)

  // Nursery Loop — late west branch
  buildSideTunnel(scene, flickerLights, ghosts, -1.2, -10, -40, 0xcc88aa, 0x120c12, 0x181018)
  toyCrib(scene, -7.6, -40)
  flickerBulb(scene, -8.8, TUNNEL_H - 0.15, -40, 0xff99cc, 5, flickerLights, 0.08)

  // Flooded Annex — late east branch
  buildSideTunnel(scene, flickerLights, ghosts, 1.2, 10, -44, 0x66bbff, 0x081018, 0x101820)
  puddle(scene, 5.5, -44, 1.1)
  puddle(scene, 8.4, -43.7, 0.8)
  flickerBulb(scene, 8.5, TUNNEL_H - 0.15, -44, 0x66bbff, 6, flickerLights, 0.09)
}
