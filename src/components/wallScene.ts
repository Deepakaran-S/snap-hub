import * as THREE from 'three'
import { imageOf, POSTERS } from '../data/posters'

const COLS = 28, ROWS = 3, W = 1.9, H = W * (297 / 210), GAP = 0.12
const STEP = (Math.PI * 2) / COLS
const R = ((W + GAP) * COLS) / (Math.PI * 2)

type Tile = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> & { userData: { id: string; row: number; from: number; delay: number; pull: number } }

/** The curved wall at the top: spins slowly, can be dragged, and hands back the poster you tap. */
export function startWall(canvas: HTMLCanvasElement, calm: boolean, on: { hover: (id: string | null) => void; pick: (id: string) => void; ready: () => void }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x0b0b0f)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(41, 1, 0.1, 60)
  const drum = new THREE.Group()
  scene.add(drum)

  // One sheet, bent to follow the wall
  const sheet = new THREE.PlaneGeometry(W, H, 14, 1)
  const at = sheet.attributes.position
  for (let i = 0; i < at.count; i++) {
    const a = at.getX(i) / R
    at.setXYZ(i, Math.sin(a) * R, at.getY(i), -Math.cos(a) * R)
  }
  sheet.computeBoundingSphere()

  let loaded = 0
  const loader = new THREE.TextureLoader()
  const papers = POSTERS.map((p) => {
    const map = loader.load(imageOf(p.id, true), () => { if (++loaded === POSTERS.length) { begin = performance.now(); on.ready() } })
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    return map
  })

  const tiles: Tile[] = []
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const n = (c * 5 + r * 7 + (c >= 17 ? 3 : 0)) % POSTERS.length
      const tile = new THREE.Mesh(sheet, new THREE.MeshBasicMaterial({ map: papers[n] })) as unknown as Tile
      const turn = (c + (r % 2) * 0.5) * STEP
      tile.rotation.y = -turn
      const fromFront = Math.min(turn, Math.PI * 2 - turn)
      tile.userData = { id: POSTERS[n].id, row: (1 - r) * (H + GAP), from: (r - 1 || (c % 2 ? 1 : -1)) * -9, delay: fromFront * 0.42 + r * 0.06, pull: 0 }
      drum.add(tile)
      tiles.push(tile)
    }

  let begin = 0, last = performance.now(), spin = 0.9, speed = 0, frame = 0, visible = true
  let hot: Tile | null = null
  const look = { x: 0, y: 0 }, pointer = new THREE.Vector2(9, 9), ray = new THREE.Raycaster()
  let drag: { x: number; moved: number } | null = null

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  const place = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect()
    pointer.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
  }
  const under = () => {
    ray.setFromCamera(pointer, camera)
    return (ray.intersectObjects(tiles)[0]?.object as Tile | undefined) ?? null
  }
  const down = (e: PointerEvent) => { place(e); drag = { x: e.clientX, moved: 0 }; speed = 0 }
  const move = (e: PointerEvent) => {
    place(e)
    if (!drag) return
    const dx = e.clientX - drag.x
    drag = { x: e.clientX, moved: drag.moved + Math.abs(dx) }
    speed = (dx / canvas.clientWidth) * 70 * Math.min(1.6, camera.aspect)
    spin += (dx / canvas.clientWidth) * 1.15 * Math.min(1.4, camera.aspect)
  }
  const up = () => {
    const tapped = drag && drag.moved < 7
    drag = null
    if (tapped) { const t = under(); if (t) on.pick(t.userData.id) }
  }
  const leave = () => { pointer.set(9, 9) }

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (!visible || !begin) return
    if (!drag) {
      speed *= Math.exp(-2.6 * dt)
      spin += (speed * 0.02 + (calm || hot ? 0 : 0.035)) * dt * (speed ? 1 : 1)
    }
    drum.rotation.y = spin
    const px = Math.abs(pointer.x) > 1 ? 0 : pointer.x, py = Math.abs(pointer.y) > 1 ? 0 : pointer.y
    if (!calm) { look.x += (px * 0.07 - look.x) * 4 * dt; look.y += (py * 0.045 - look.y) * 4 * dt }
    camera.position.set(0, look.y * 6, 2)
    camera.rotation.set(-look.y * 0.4, -look.x, 0)

    drum.updateMatrixWorld()
    const next = drag || Math.abs(pointer.x) > 1 ? null : under()
    if (next !== hot) { hot = next; on.hover(hot?.userData.id ?? null) }
    const t = (now - begin) / 1000
    for (const tile of tiles) {
      const d = tile.userData
      const k = calm ? 1 : Math.min(1, Math.max(0, (t - d.delay) / 1.25))
      const ease = 1 - Math.pow(1 - k, 4)
      d.pull += ((tile === hot ? 1 : 0) - d.pull) * Math.min(1, 10 * dt)
      tile.position.y = d.row + d.from * (1 - ease)
      const s = 1 - d.pull * 0.13
      tile.scale.set(s, 1, s)
      const dim = hot && tile !== hot ? 0.55 : 1
      const shade = tile.material.color.r + (dim - tile.material.color.r) * Math.min(1, 7 * dt)
      tile.material.color.setScalar(shade)
    }
    renderer.render(scene, camera)
  }

  const sizes = new ResizeObserver(resize)
  sizes.observe(canvas)
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  seen.observe(canvas)
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointerleave', leave)
  addEventListener('pointermove', move)
  addEventListener('pointerup', up)
  const cancel = () => { drag = null }
  addEventListener('pointercancel', cancel)
  resize()
  frame = requestAnimationFrame(draw)

  return () => {
    cancelAnimationFrame(frame)
    sizes.disconnect(); seen.disconnect()
    canvas.removeEventListener('pointerdown', down)
    canvas.removeEventListener('pointerleave', leave)
    removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel)
    papers.forEach((p) => p.dispose()); tiles.forEach((t) => t.material.dispose()); sheet.dispose(); renderer.dispose()
  }
}
