import * as THREE from 'three'
import { consumeInteract, getMovementInput } from '../lib/gameInput'
import { getLookSpeed, getTargetPixelRatio } from '../lib/device'
import { buildWorld, type WorldScene } from './buildTunnel'
import { markPaperCollected } from './buildPapers'
import { canWalk, getZone, type Zone } from './worldBounds'

const TUNNEL_EYE = 1.55
const HOUSE_EYE = 1.6
const CASTLE_EYE = 1.7
const MOVE_SPEED = 4.2
const SPRINT = 1.6
const RADIUS = 0.3
const PI_2 = Math.PI / 2
const FOG_COLOR = 0x080604
const INTERACT_DIST = 2.8
const POS_REPORT_MS = 120
const PAPER_CHECK_MS = 150
const LIGHT_RANGE = 18
const GHOST_RANGE = 22
const IDLE_FRAME_MS = 120

const ZONE_FOG: Record<Zone, { near: number; far: number; bg: number }> = {
  house: { near: 4, far: 32, bg: 0x0c0a08 },
  whisper: { near: 2.5, far: 16, bg: 0x060810 },
  forgotten: { near: 2.5, far: 18, bg: 0x100806 },
  ash: { near: 2, far: 14, bg: 0x100808 },
  redmaw: { near: 2, far: 12, bg: 0x140404 },
  bone: { near: 2.5, far: 15, bg: 0x0c0c0a },
  mirror: { near: 2, far: 14, bg: 0x080a14 },
  static: { near: 2, far: 13, bg: 0x060c08 },
  hollow: { near: 1.5, far: 11, bg: 0x08040c },
  nursery: { near: 2, far: 13, bg: 0x140814 },
  flooded: { near: 2, far: 13, bg: 0x061018 },
  houseTunnel: { near: 2.5, far: 14, bg: 0x120e0a },
  castle: { near: 3, far: 28, bg: 0x101018 },
  tunnel: { near: 3, far: 22, bg: FOG_COLOR },
}

export type { Zone }

export type GameEngineOptions = {
  onZoneChange?: (zone: Zone) => void
  onPositionChange?: (x: number, z: number) => void
  onPaperNearby?: (paperId: string | null) => void
  onPaperRead?: (paperId: string) => void
}

export class GameEngine {
  readonly scene = new THREE.Scene()
  readonly camera: THREE.PerspectiveCamera
  readonly renderer: THREE.WebGLRenderer
  private euler = new THREE.Euler(0, 0, 0, 'YXZ')
  private moveDir = new THREE.Vector3()
  private forward = new THREE.Vector3()
  private right = new THREE.Vector3()
  private flashDir = new THREE.Vector3()
  private lightPos = new THREE.Vector3()
  private ghostTarget = new THREE.Vector3()
  private up = new THREE.Vector3(0, 1, 0)
  private bgColor = new THREE.Color(FOG_COLOR)
  private lookSpeed = getLookSpeed()
  private pointerId: number | null = null
  private mouseDragging = false
  private last = { x: 0, y: 0 }
  private raf = 0
  private playing = false
  private reading = false
  private pageVisible = true
  private flashlight: THREE.PointLight
  private world!: WorldScene
  private sceneLights: THREE.PointLight[] = []
  private flashBase = 10
  private currentZone: Zone = 'tunnel'
  private nearbyPaperId: string | null = null
  private lastPosReport = 0
  private lastPaperCheck = 0
  private lastReportedX = 0
  private lastReportedZ = 0
  private lastFrame = 0
  private lastRender = 0
  private elapsed = 0
  private resizeObserver: ResizeObserver | null = null
  private onZoneChange?: (zone: Zone) => void
  private onPositionChange?: (x: number, z: number) => void
  private onPaperNearby?: (paperId: string | null) => void
  private onPaperRead?: (paperId: string) => void
  private onVisibility = () => {
    this.pageVisible = document.visibilityState === 'visible'
    if (this.pageVisible) this.lastFrame = performance.now()
  }

  constructor(container: HTMLElement, options: GameEngineOptions = {}) {
    this.onZoneChange = options.onZoneChange
    this.onPositionChange = options.onPositionChange
    this.onPaperNearby = options.onPaperNearby
    this.onPaperRead = options.onPaperRead

    const w = container.clientWidth || window.innerWidth
    const h = container.clientHeight || window.innerHeight

    this.scene.background = this.bgColor
    this.scene.fog = new THREE.Fog(FOG_COLOR, 3, 22)

    this.world = buildWorld(this.scene)

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.PointLight) this.sceneLights.push(obj)
    })

    this.camera = new THREE.PerspectiveCamera(72, w / h, 0.1, 100)
    this.resetCamera()

    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(getTargetPixelRatio())
    this.renderer.setSize(w, h, false)
    this.renderer.domElement.style.display = 'block'
    this.renderer.domElement.style.width = '100%'
    this.renderer.domElement.style.height = '100%'
    this.renderer.domElement.style.touchAction = 'none'
    container.appendChild(this.renderer.domElement)

    this.flashlight = new THREE.PointLight(0xffddbb, 4, 14, 1.6)
    this.scene.add(this.flashlight)

    this.bindInput()
    this.bindResize(container)
    document.addEventListener('visibilitychange', this.onVisibility)
    this.lastFrame = performance.now()
    this.tick()
  }

  private resetCamera() {
    this.camera.position.set(0, TUNNEL_EYE, 2)
    this.camera.lookAt(0, TUNNEL_EYE, -8)
    this.euler.setFromQuaternion(this.camera.quaternion)
    this.currentZone = 'tunnel'
    this.applyZoneFog('tunnel')
  }

  setPlaying(v: boolean) {
    this.playing = v
    if (v) {
      this.resetCamera()
      this.reportPosition(this.camera.position.x, this.camera.position.z, true)
    } else {
      for (const p of this.world.papers) {
        p.collected = false
        p.group.visible = true
      }
      this.nearbyPaperId = null
      this.onPaperNearby?.(null)
      this.reading = false
      this.pointerId = null
      this.mouseDragging = false
    }
    this.flashBase = v ? 10 : 3
    this.flashlight.intensity = this.flashBase
    this.lastRender = 0
  }

  setReading(v: boolean) {
    this.reading = v
    if (v) {
      this.pointerId = null
      this.mouseDragging = false
    }
  }

  tryInteract() {
    if (!this.playing || this.reading || !this.nearbyPaperId) return false
    const paper = this.world.papers.find((p) => p.id === this.nearbyPaperId && !p.collected)
    if (!paper) return false
    markPaperCollected(paper)
    this.onPaperRead?.(paper.id)
    this.nearbyPaperId = null
    this.onPaperNearby?.(null)
    return true
  }

  private reportPosition(x: number, z: number, force = false) {
    const now = performance.now()
    const moved = Math.hypot(x - this.lastReportedX, z - this.lastReportedZ) > 0.5
    if (!force && !moved && now - this.lastPosReport < POS_REPORT_MS) return
    if (!force && now - this.lastPosReport < 60) return
    this.lastPosReport = now
    this.lastReportedX = x
    this.lastReportedZ = z
    this.onPositionChange?.(x, z)
  }

  private applyZoneFog(zone: Zone) {
    const f = ZONE_FOG[zone]
    const fog = this.scene.fog as THREE.Fog
    fog.near = f.near
    fog.far = f.far
    this.bgColor.setHex(f.bg)
    this.scene.background = this.bgColor
  }

  private updateZone(x: number, z: number) {
    const zone = getZone(x, z)
    if (zone === this.currentZone) return
    this.currentZone = zone
    this.onZoneChange?.(zone)
    this.applyZoneFog(zone)
  }

  private bindResize(container: HTMLElement) {
    const resize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      if (w === 0 || h === 0) return
      this.camera.aspect = w / h
      this.camera.updateProjectionMatrix()
      this.renderer.setPixelRatio(getTargetPixelRatio())
      this.renderer.setSize(w, h, false)
    }

    this.resizeObserver = new ResizeObserver(resize)
    this.resizeObserver.observe(container)
    this.onResize = resize
  }

  private onResize!: () => void

  private isUI(target: EventTarget | null) {
    return target instanceof Element && target.closest('[data-game-ui]') !== null
  }

  private isLookZone(clientX: number) {
    const rect = this.renderer.domElement.getBoundingClientRect()
    return clientX >= rect.left + rect.width * 0.34
  }

  private cullLights(px: number, pz: number) {
    for (const light of this.sceneLights) {
      light.getWorldPosition(this.lightPos)
      const dist = Math.hypot(px - this.lightPos.x, pz - this.lightPos.z)
      light.visible = dist <= LIGHT_RANGE
    }
  }

  private animateLights(dt: number, elapsed: number, px: number, pz: number) {
    if (!this.playing) return

    this.cullLights(px, pz)

    for (const f of this.world.flickerLights) {
      if (!f?.light?.visible) continue
      const flicker =
        Math.sin(elapsed * f.speed * 7.1 + f.base) * 0.2 +
        Math.sin(elapsed * f.speed * 13.7) * 0.1
      const dead = Math.random() < f.deadChance * dt * 60 ? 0.05 : 1
      f.light.intensity = (f.base + flicker * f.base) * dead
    }

    const ff = Math.sin(elapsed * 11.3) * 0.08 + (Math.random() < 0.015 ? -0.35 : 0)
    this.flashlight.intensity = Math.max(2, this.flashBase + ff * this.flashBase)

    for (let i = 0; i < this.world.ghosts.length; i++) {
      const g = this.world.ghosts[i]
      const dist = Math.hypot(px - g.position.x, pz - g.position.z)
      if (dist > GHOST_RANGE) {
        g.visible = false
        continue
      }
      g.visible = true
      g.position.y = Math.sin(elapsed * 1.2 + i * 2) * 0.08
      this.ghostTarget.set(px, g.position.y + 1.4, pz)
      g.lookAt(this.ghostTarget)
    }
  }

  private checkNearbyPaper(now: number) {
    if (now - this.lastPaperCheck < PAPER_CHECK_MS) return
    this.lastPaperCheck = now

    let closest: string | null = null
    let closestDist = INTERACT_DIST
    const px = this.camera.position.x
    const pz = this.camera.position.z

    for (const paper of this.world.papers) {
      if (paper.collected) continue
      const dx = px - paper.group.position.x
      const dz = pz - paper.group.position.z
      const dist = Math.hypot(dx, dz)
      if (dist < closestDist) {
        closestDist = dist
        closest = paper.id
      }
    }

    if (closest !== this.nearbyPaperId) {
      this.nearbyPaperId = closest
      this.onPaperNearby?.(closest)
    }
  }

  private bindInput() {
    const el = this.renderer.domElement

    const applyLook = (dx: number, dy: number) => {
      if (this.reading) return
      this.euler.setFromQuaternion(this.camera.quaternion)
      this.euler.y -= dx * this.lookSpeed
      this.euler.x -= dy * this.lookSpeed
      this.euler.x = Math.max(-PI_2, Math.min(PI_2, this.euler.x))
      this.camera.quaternion.setFromEuler(this.euler)
    }

    const onPointerDown = (e: PointerEvent) => {
      if (!this.playing || this.reading || e.button !== 0) return
      if (this.isUI(e.target)) return
      if (e.pointerType === 'touch' && !this.isLookZone(e.clientX)) return

      if (e.pointerType === 'mouse') {
        this.mouseDragging = true
      } else {
        this.pointerId = e.pointerId
        el.setPointerCapture(e.pointerId)
      }
      this.last = { x: e.clientX, y: e.clientY }
    }

    const onPointerMove = (e: PointerEvent) => {
      const active =
        e.pointerType === 'mouse' ? this.mouseDragging : this.pointerId === e.pointerId
      if (!active) return
      applyLook(e.clientX - this.last.x, e.clientY - this.last.y)
      this.last = { x: e.clientX, y: e.clientY }
    }

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        this.mouseDragging = false
        return
      }
      if (this.pointerId !== e.pointerId) return
      this.pointerId = null
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    }

    el.addEventListener('pointerdown', onPointerDown)
    el.addEventListener('pointermove', onPointerMove)
    el.addEventListener('pointerup', onPointerUp)
    el.addEventListener('pointercancel', onPointerUp)
  }

  private tick = () => {
    this.raf = requestAnimationFrame(this.tick)

    if (!this.pageVisible) return

    const now = performance.now()
    const frameGap = this.playing ? 0 : IDLE_FRAME_MS
    if (now - this.lastRender < frameGap) return

    const dt = Math.min((now - this.lastFrame) / 1000, 1 / 30)
    this.lastFrame = now
    this.elapsed += dt

    const pos = this.camera.position
    const px = pos.x
    const pz = pos.z

    if (this.playing && !this.reading) {
      const k = getMovementInput()
      const zone = getZone(px, pz)
      const eye =
        zone === 'castle' ? CASTLE_EYE : zone === 'house' || zone === 'houseTunnel' ? HOUSE_EYE : TUNNEL_EYE
      pos.y = eye

      this.updateZone(px, pz)
      this.reportPosition(px, pz)
      this.checkNearbyPaper(now)

      if (consumeInteract()) this.tryInteract()

      if (k.forward || k.backward || k.left || k.right) {
        this.camera.getWorldDirection(this.forward)
        this.forward.y = 0
        if (this.forward.lengthSq() > 0) this.forward.normalize()
        this.right.crossVectors(this.forward, this.up).normalize()

        this.moveDir.set(0, 0, 0)
        if (k.forward) this.moveDir.add(this.forward)
        if (k.backward) this.moveDir.sub(this.forward)
        if (k.left) this.moveDir.sub(this.right)
        if (k.right) this.moveDir.add(this.right)

        if (this.moveDir.lengthSq() > 0) {
          const speed = MOVE_SPEED * (k.sprint ? SPRINT : 1)
          this.moveDir.normalize().multiplyScalar(speed * dt)
          const nx = pos.x + this.moveDir.x
          const nz = pos.z + this.moveDir.z
          if (canWalk(nx, pos.z, RADIUS)) pos.x = nx
          if (canWalk(pos.x, nz, RADIUS)) pos.z = nz
        }
      }

      this.animateLights(dt, this.elapsed, px, pz)
    } else {
      this.cullLights(px, pz)
    }

    this.flashlight.position.copy(pos)
    this.camera.getWorldDirection(this.flashDir)
    this.flashlight.position.addScaledVector(this.flashDir, 0.4)

    this.renderer.render(this.scene, this.camera)
    this.lastRender = now
  }

  dispose() {
    cancelAnimationFrame(this.raf)
    window.removeEventListener('resize', this.onResize)
    document.removeEventListener('visibilitychange', this.onVisibility)
    this.resizeObserver?.disconnect()
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }
}
