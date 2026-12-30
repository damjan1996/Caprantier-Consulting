import {
  DirectionalLight, HemisphereLight, Mesh, PerspectiveCamera, PMREMGenerator, Scene, WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { createModels } from './process-objects'

/** In der Laufzeit und für die WebP-Standbilder wird dieselbe Kamera benutzt. */
export function createStudio(canvas: HTMLCanvasElement, width: number) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setSize(width, Math.round(width * .75), false)
  const scene = new Scene()
  const camera = new PerspectiveCamera(31, 4/3, .1, 25)
  camera.position.z = 7.6
  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const env = pmrem.fromScene(room, .018)
  room.dispose()
  pmrem.dispose()
  scene.environment = env.texture
  scene.environmentIntensity = .74

  const key = new DirectionalLight(0xfffcfa, 1.35)
  key.position.set(3.2, 6, 4.5)
  const rim = new DirectionalLight(0x91ceff, 2.4)
  rim.position.set(-5, 2, -2)
  scene.add(key, rim, new HemisphereLight(0xeaf3ff, 0x7d8ed4, .82))
  const objects = createModels()
  scene.add(...objects)

  function draw(step: number, x: number, y: number, offsets?: readonly number[]) {
    objects.forEach((object, i) => {
      const turn = offsets?.[i] ?? (i === step ? 0 : 1)
      object.visible = Math.abs(turn) < 1
      if (!object.visible) return
      object.rotation.set(y, x + turn * .89, turn * -.16)
      object.position.x = turn * 4.5
      object.scale.setScalar(1 - Math.abs(turn) * .4)
    })
    renderer.render(scene, camera)
  }
  return {
    draw,
    resize(size: number) {
      if (canvas.width !== size) renderer.setSize(size, Math.round(size * .75), false)
    },
    dispose() {
      scene.traverse(obj => {
        if (obj instanceof Mesh) {
          obj.geometry.dispose()
          obj.material.dispose()
        }
      })
      env.dispose()
      renderer.dispose()
    },
  }
}
