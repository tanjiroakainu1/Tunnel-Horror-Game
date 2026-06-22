export const input = {
  active: false,
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  interact: false,
}

export const touchInput = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  interact: false,
}

export type MoveKey = 'forward' | 'backward' | 'left' | 'right'

const MOVEMENT_KEYS = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ShiftLeft',
  'ShiftRight',
  'KeyE',
])

function setKey(code: string, value: boolean) {
  switch (code) {
    case 'KeyW':
    case 'ArrowUp':
      input.forward = value
      break
    case 'KeyS':
    case 'ArrowDown':
      input.backward = value
      break
    case 'KeyA':
    case 'ArrowLeft':
      input.left = value
      break
    case 'KeyD':
    case 'ArrowRight':
      input.right = value
      break
    case 'ShiftLeft':
    case 'ShiftRight':
      input.sprint = value
      break
    case 'KeyE':
      input.interact = value
      break
  }
}

function onKeyDown(e: KeyboardEvent) {
  if (!input.active || !MOVEMENT_KEYS.has(e.code)) return
  e.preventDefault()
  setKey(e.code, true)
}

function onKeyUp(e: KeyboardEvent) {
  if (!MOVEMENT_KEYS.has(e.code)) return
  setKey(e.code, false)
}

function resetKeyboardInput() {
  input.forward = false
  input.backward = false
  input.left = false
  input.right = false
  input.sprint = false
  input.interact = false
}

export function resetTouchInput() {
  touchInput.forward = false
  touchInput.backward = false
  touchInput.left = false
  touchInput.right = false
  touchInput.sprint = false
  touchInput.interact = false
}

function resetInput() {
  resetKeyboardInput()
  resetTouchInput()
}

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', onKeyDown, { capture: true })
  window.addEventListener('keyup', onKeyUp, { capture: true })
  window.addEventListener('blur', resetInput)
}

export function setInputActive(active: boolean) {
  input.active = active
  if (!active) resetInput()
}

export function setTouchMove(key: MoveKey, value: boolean) {
  touchInput[key] = value
}

export function setTouchSprint(value: boolean) {
  touchInput.sprint = value
}

export function setTouchInteract(value: boolean) {
  touchInput.interact = value
}

export function getMovementInput() {
  return {
    forward: input.forward || touchInput.forward,
    backward: input.backward || touchInput.backward,
    left: input.left || touchInput.left,
    right: input.right || touchInput.right,
    sprint: input.sprint || touchInput.sprint,
    interact: input.interact || touchInput.interact,
  }
}

export function consumeInteract(): boolean {
  if (!input.interact && !touchInput.interact) return false
  input.interact = false
  touchInput.interact = false
  return true
}
