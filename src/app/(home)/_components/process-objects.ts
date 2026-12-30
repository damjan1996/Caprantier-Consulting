import {
  CircleGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshStandardMaterial, Shape, SphereGeometry, TorusGeometry,
  type BufferGeometry, type Material,
} from 'three'

/** Vier eigenständige Modelle, konstruiert in derselben Maßeinheit. */
export function createModels() {
  function surface(color: number, metalness: number, roughness: number) {
    return new MeshStandardMaterial({ color, metalness, roughness })
  }

  const white = surface(0xf3f9ff, .22, .23)
  const ice = surface(0xa6c8ff, .36, .24)
  const silver = surface(0xc5d5ef, .86, .22)
  const blue = surface(0x0b46ef, .4, .18)
  const deep = surface(0x0c267a, .63, .18)
  const navy = surface(0x132344, .48, .25)

  function group(parent: Group, x: number, y: number, z: number) {
    const g = new Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }

  function part(parent: Group, geometry: BufferGeometry, material: Material, x: number, y: number, z: number) {
    const mesh = new Mesh(geometry, material)
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }

  function cast(shape: Shape, depth: number, bevel: number) {
    const geo = new ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 6, curveSegments: 10 })
    return geo.translate(0, 0, -depth / 2)
  }

  function slab(w: number, h: number, r: number, d: number, b: number, tail = false) {
    const x = w / 2 - b, y = h / 2 - b
    r = Math.min(r, x, y)
    const s = new Shape()
    s.moveTo(-x + r, -y)
    if (tail) {
      s.lineTo(-x + r + .02, -y)
      s.quadraticCurveTo(-x + r + .04, -y - .14, -x + r - .065, -y - .32)
      s.quadraticCurveTo(-x + r + .23, -y - .27, -x + r + .45, -y)
    }
    s.lineTo(x-r, -y)
    s.quadraticCurveTo(x, -y, x, -y+r)
    s.lineTo(x, y-r)
    s.quadraticCurveTo(x, y, x-r, y)
    s.lineTo(-x+r, y)
    s.quadraticCurveTo(-x, y, -x, y-r)
    s.lineTo(-x, -y+r)
    s.quadraticCurveTo(-x, -y, -x+r, -y)
    return cast(s, d, b)
  }

  function disk(g: Group, x: number, y: number, z: number, r: number, d: number, mat: Material) {
    const face = part(g, new CylinderGeometry(r, r, d, 96), mat, x, y, z)
    face.rotation.x = Math.PI / 2
    return face
  }

  function hoop(g: Group, x: number, y: number, z: number, radius: number, thickness: number, mat: Material) {
    return part(g, new TorusGeometry(radius, thickness, 22, 96), mat, x, y, z)
  }

  function check(g: Group, x: number, y: number, z: number, scale: number) {
    const shape = new Shape()
    shape.moveTo(-.45, .02)
    shape.lineTo(-.36, .12)
    shape.lineTo(-.12, -.115)
    shape.lineTo(.365, .365)
    shape.lineTo(.465, .265)
    shape.lineTo(-.12, -.325)
    shape.closePath()
    part(g, cast(shape,.025,.026), white, x, y, z).scale.setScalar(scale)
  }

  const conversation = new Group()
  const back = group(conversation, .52, .57, -.31)
  back.rotation.set(-.04,-.41,-.105)
  const reply = part(back, slab(2.94,1.79,.65,.25,.13,true), white,0,0,0)
  reply.scale.x = -1
  for (let i = 0; i < 3; i++) {
    part(back, new SphereGeometry(.146, 32, 24), blue, -.28 + i*.46, .25, .272).scale.z = .63
  }
  const front = group(conversation, -.52, -.29, .41)
  front.rotation.set(.135,.34,.075)
  part(front, slab(2.88,1.72,.68,.26,.14,true), blue,0,0,0)
  const bars = [.20,.45,.82,.51,.95,.66,.33,.52,.21]
  bars.forEach((v,i) => part(front, slab(.087,v,.04,.022,.021), white, (i-4)*.188, 0, .287))

  const target = new Group()
  const face = group(target, -.25, -.04, 0)
  face.rotation.set(.22,.55,-.13)
  disk(face,0,0,-.05,1.48,.41,deep)
  hoop(face,0,0,-.19,1.44,.073,blue)
  hoop(face,0,0,.115,1.454,.05,silver)
  for (let i = 0; i < 5; i++) {
    const radius = 1.425 - .289*i
    const paint = i%2 ? white : blue
    disk(face,0,0,.17+i*.047,radius,.084,paint)
    hoop(face,0,0,.193+i*.047,radius-.019,.023,paint)
  }
  const dart = group(face,0,0,.4)
  dart.rotation.set(-.45,.49,.5)
  disk(dart,0,0,1.04,.057,2.01,silver)
  disk(dart,0,0,1.58,.075,.4,navy)
  for (let i=0; i<3; i++) {
    const fin = group(dart,0,0,1.67)
    fin.rotation.z = i * Math.PI*2/3
    const s = new Shape()
    s.moveTo(0,0)
    s.lineTo(.27,.29)
    s.lineTo(.27,.73)
    s.lineTo(0,.57)
    s.closePath()
    part(fin, cast(s,.035,.019),blue,0,0,0).rotation.x = Math.PI/2
  }

  const contacts = new Group()
  const stack = group(contacts,-.21,.06,-.05)
  stack.rotation.set(.08,.38,.07)
  for (let i=2;i>=0;i--) {
    const card = group(stack,i*.042,i*.24-.19,-i*.38)
    card.rotation.z = -.087*i
    part(card,slab(3.21,2.05,.26,.1,.065),[white,blue,ice][i],0,0,0)
  }
  disk(stack,-.83,-.18,.15,.533,.085,ice)
  part(stack,new SphereGeometry(.158,32,20),blue,-.83,-.025,.185)
  const bust = new Shape()
  bust.moveTo(-.312,0)
  bust.bezierCurveTo(-.305,.31,.305,.31,.312,0)
  bust.closePath()
  part(stack,cast(bust,.036,.023),blue,-.83,-.46,.21)
  for (let i=0;i<3;i++) {
    const w = [1.01,1.38,.8][i]
    part(stack,slab(w,.114,.05,.024,.021),i ? ice : navy,-.02+w/2,.137-i*.289,.131)
  }
  const lens = group(contacts,.87,-.135,.66)
  lens.rotation.set(.14,-.27,.64)
  hoop(lens,0,0,0,.64,.105,silver)
  hoop(lens,0,0,.025,.562,.035,blue)
  const pane = part(lens,new CircleGeometry(.556,72),new MeshStandardMaterial({
    transparent:true, opacity:.23, color:0x9de5ff, roughness:.14, metalness:.6,
  }),0,0,0)
  pane.material.depthWrite = false
  part(lens,new CylinderGeometry(.082,.08,.28,32),silver,0,-.81,0)
  part(lens,new CylinderGeometry(.14,.14,.739,44),blue,0,-1.23,0)
  part(lens,new SphereGeometry(.14,32,20),blue,0,-1.59,0).scale.y=.61

  const appointment = new Group()
  const calendar = group(appointment, -.1, -.02, 0)
  calendar.rotation.set(.16,.42,.045)
  part(calendar,slab(3.16,2.69,.325,.215,.11),deep,0,0,-.22)
  part(calendar,slab(3.11,2.62,.305,.13,.08),white,0,0,.086)
  part(calendar,slab(3.17,.69,.15,.33,.08),blue,0,1,.072)
  for (const x of [-.86,.86]) {
    disk(calendar,x,.998,.318,.155,.05,deep)
    hoop(calendar,x,1.322,.051,.435,.086,silver).rotation.y=Math.PI/2
  }
  for(let i=0;i<3;i++) for(let j=0;j<4;j++) {
    part(calendar,slab(.345,.255,.057,.024,.024),ice,-.985+j*.65,.23-i*.521,.25)
  }
  const seal = group(appointment,1.03,-.652,.625)
  seal.rotation.set(-.035,-.26,.06)
  disk(seal,0,0,.01,.739,.26,blue)
  hoop(seal,0,0,.122,.704,.058,blue)
  check(seal,0,0,.182,1.05)

  return [conversation,target,contacts,appointment]
}
