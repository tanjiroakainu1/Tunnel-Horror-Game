import * as THREE from 'three'

export type StoryPaperObject = {
  id: string
  group: THREE.Group
  collected: boolean
}

export function buildPaper(
  id: string,
  x: number,
  y: number,
  z: number,
  rotY: number,
): StoryPaperObject {
  const g = new THREE.Group()
  g.position.set(x, y, z)
  g.rotation.y = rotY
  g.userData.paperId = id

  const backboard = new THREE.Mesh(
    new THREE.BoxGeometry(0.74, 0.96, 0.05),
    new THREE.MeshLambertMaterial({ color: 0x17110d }),
  )
  backboard.position.z = -0.03
  g.add(backboard)

  const sheet = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 0.74),
    new THREE.MeshLambertMaterial({ color: 0xd7c7a6, side: THREE.DoubleSide }),
  )
  g.add(sheet)

  const stain = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.22),
    new THREE.MeshBasicMaterial({ color: 0x4a0808, transparent: true, opacity: 0.6 }),
  )
  stain.position.set(0.12, -0.16, 0.01)
  g.add(stain)

  const pin = new THREE.Mesh(
    new THREE.SphereGeometry(0.025, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xff5522 }),
  )
  pin.position.set(0, 0.33, 0.03)
  g.add(pin)

  const marker = new THREE.Mesh(
    new THREE.ConeGeometry(0.08, 0.16, 3),
    new THREE.MeshBasicMaterial({ color: 0xffbb55 }),
  )
  marker.rotation.z = Math.PI
  marker.position.set(0, 0.62, 0.04)
  g.add(marker)

  const glow = new THREE.Mesh(
    new THREE.RingGeometry(0.12, 0.38, 12),
    new THREE.MeshBasicMaterial({
      color: 0xffaa55,
      transparent: true,
      opacity: 0.45,
      side: THREE.DoubleSide,
    }),
  )
  glow.position.set(0, 0, 0.06)
  g.add(glow)

  return { id, group: g, collected: false }
}

export function markPaperCollected(paper: StoryPaperObject) {
  paper.collected = true
  paper.group.visible = false
}
