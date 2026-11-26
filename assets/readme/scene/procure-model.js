// Exploded hydraulic actuator assembly, the demo BOM in src/lib/procureai.ts,
// modelled in inches. Real numbers used: the 6061 plate is 12 x 8 x 0.5 in,
// the cylinder is 2 in bore x 8 in stroke, the tubing is 6 mm, the fastener
// kit is 16 M6 socket head screws. Every other proportion is a visual guess.
import * as THREE from "three";
import { grainTexture } from "./annotate.js";

export function buildActuator() {
  const g = new THREE.Group();
  const brushed = grainTexture(3, 1, 170, 85); brushed.repeat.set(1, 30);
  const alu = new THREE.MeshStandardMaterial({ color: 0xb6b7ba, metalness: 0.9, roughness: 0.4, roughnessMap: brushed, envMapIntensity: 0.9 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8e9094, metalness: 0.95, roughness: 0.3, envMapIntensity: 1.0 });
  const black = new THREE.MeshStandardMaterial({ color: 0x1f2024, metalness: 0.6, roughness: 0.5, envMapIntensity: 0.6 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xd8d9dc, metalness: 1.0, roughness: 0.12, envMapIntensity: 1.2 });
  const ss = new THREE.MeshStandardMaterial({ color: 0xa8a9ad, metalness: 0.95, roughness: 0.35, envMapIntensity: 0.9 });
  const coil = new THREE.MeshStandardMaterial({ color: 0x2a2c31, metalness: 0.2, roughness: 0.7 });
  const plastic = new THREE.MeshPhysicalMaterial({ color: 0x3a3d44, metalness: 0, roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.3 });
  const tubeMat = new THREE.MeshPhysicalMaterial({ color: 0x23262b, metalness: 0, roughness: 0.3, clearcoat: 0.6, clearcoatRoughness: 0.25 });
  const lime = new THREE.MeshBasicMaterial({ color: 0xC6F432 });

  const add = (parent, geo, mat, pos, rot) => {
    const m = new THREE.Mesh(geo, mat);
    if (pos) m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const anchors = {}, explode = [];

  // ---- 1. mounting plate 12 x 8 x 0.5, four corner holes ----
  const PL = 12, PW = 8, PT = 0.5;
  const shape = new THREE.Shape();
  shape.moveTo(-PL / 2, -PW / 2); shape.lineTo(PL / 2, -PW / 2); shape.lineTo(PL / 2, PW / 2); shape.lineTo(-PL / 2, PW / 2); shape.closePath();
  const holes = [[-5.2, -3.2], [5.2, -3.2], [5.2, 3.2], [-5.2, 3.2]];
  holes.forEach(([x, z]) => { const p = new THREE.Path(); p.absarc(x, z, 0.14, 0, Math.PI * 2, true); shape.holes.push(p); });
  const plateGeo = new THREE.ExtrudeGeometry(shape, { depth: PT, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2, curveSegments: 24 });
  plateGeo.rotateX(Math.PI / 2); plateGeo.translate(0, PT, 0);
  add(g, plateGeo, alu);
  anchors.plate = new THREE.Vector3(-PL / 2 + 0.3, PT, -0.6);

  // ---- 6. M6 socket head screws, four of the sixteen shown above their holes ----
  const screws = new THREE.Group(); g.add(screws);
  holes.forEach(([x, z], i) => {
    const s = new THREE.Group(); s.position.set(x, PT + 1.4 + i * 0.1, z);
    add(s, new THREE.CylinderGeometry(0.2, 0.2, 0.24, 24), ss, [0, 0.12, 0]);
    add(s, new THREE.CylinderGeometry(0.1, 0.1, 0.12, 6), black, [0, 0.19, 0]);
    add(s, new THREE.CylinderGeometry(0.118, 0.118, 0.7, 16), ss, [0, -0.35, 0]);
    screws.add(s);
    explode.push([new THREE.Vector3(x, PT + 1.4 + i * 0.1 - 0.7, z), new THREE.Vector3(x, PT, z)]);
  });
  anchors.screws = new THREE.Vector3(holes[2][0] + 0.2, PT + 1.6 + 0.2, holes[2][1]);

  // ---- 2. hydraulic cylinder, 2 in bore x 8 in stroke, tie-rod construction ----
  const cyl = new THREE.Group(); cyl.position.set(-1.6, PT + 3.4, -1.2); g.add(cyl);
  const BODY_L = 9.6, BODY_R = 1.25;
  add(cyl, new THREE.CylinderGeometry(BODY_R, BODY_R, BODY_L, 48), alu, [0, 0, 0], [0, 0, Math.PI / 2]);
  [-BODY_L / 2 + 0.45, BODY_L / 2 - 0.45].forEach((x) => add(cyl, new THREE.BoxGeometry(0.9, 2.9, 2.9), steel, [x, 0, 0]));
  [[1.2, 1.2], [1.2, -1.2], [-1.2, 1.2], [-1.2, -1.2]].forEach(([y, z]) => {
    add(cyl, new THREE.CylinderGeometry(0.11, 0.11, BODY_L + 1.0, 12), ss, [0, y, z], [0, 0, Math.PI / 2]);
    [-BODY_L / 2 - 0.35, BODY_L / 2 + 0.35].forEach((x) => add(cyl, new THREE.CylinderGeometry(0.2, 0.2, 0.3, 6), ss, [x, y, z], [0, 0, Math.PI / 2]));
  });
  // rod, extended, with a clevis end
  add(cyl, new THREE.CylinderGeometry(0.5, 0.5, 5.4, 32), chrome, [BODY_L / 2 + 2.7, 0, 0], [0, 0, Math.PI / 2]);
  add(cyl, new THREE.BoxGeometry(1.2, 1.4, 1.0), steel, [BODY_L / 2 + 5.4 + 0.6, 0, 0]);
  add(cyl, new THREE.CylinderGeometry(0.25, 0.25, 1.3, 20), ss, [BODY_L / 2 + 5.4 + 0.75, 0, 0], [Math.PI / 2, 0, 0]);
  // two ports on top of the end caps
  [-BODY_L / 2 + 0.45, BODY_L / 2 - 0.45].forEach((x) => add(cyl, new THREE.CylinderGeometry(0.28, 0.28, 0.5, 20), steel, [x, 1.6, 0]));
  anchors.cylinder = cyl.position.clone().add(new THREE.Vector3(-2.4, BODY_R, 0.6));
  anchors.rod = cyl.position.clone().add(new THREE.Vector3(BODY_L / 2 + 3.2, 0.45, 0.3));
  explode.push([cyl.position.clone().add(new THREE.Vector3(-3.5, -1.45, 0)), new THREE.Vector3(cyl.position.x - 3.5, PT, cyl.position.z)]);
  explode.push([cyl.position.clone().add(new THREE.Vector3(3.5, -1.45, 0)), new THREE.Vector3(cyl.position.x + 3.5, PT, cyl.position.z)]);

  // ---- 3. 24 V 3-way solenoid valve: body block, coil, connector ----
  const valve = new THREE.Group(); valve.position.set(-2.2, PT + 1.9, 2.2); g.add(valve);
  add(valve, new THREE.BoxGeometry(2.4, 1.2, 1.4), alu, [0, 0.6, 0]);
  add(valve, new THREE.CylinderGeometry(0.62, 0.62, 1.7, 32), coil, [-0.55, 1.2 + 0.85, 0]);
  add(valve, new THREE.BoxGeometry(0.7, 0.5, 0.5), plastic, [0.75, 1.2 + 0.25, 0]);
  [[-0.9, 0.8], [0.9, 0.8], [-0.9, -0.8]].forEach(([x, z]) => add(valve, new THREE.CylinderGeometry(0.16, 0.16, 0.2, 6), ss, [x, 1.2 + 0.1, z * 0.5]));
  anchors.valve = valve.position.clone().add(new THREE.Vector3(-0.55, 1.2 + 1.7, 0.2));
  explode.push([valve.position.clone(), new THREE.Vector3(valve.position.x, PT, valve.position.z)]);

  // ---- 4. pressure sensor 0 to 1600 psi: hex base, body, M12 connector ----
  const sens = new THREE.Group(); sens.position.set(1.6, PT + 1.2, 2.6); g.add(sens);
  add(sens, new THREE.CylinderGeometry(0.42, 0.42, 0.36, 6), ss, [0, 0.18, 0]);
  add(sens, new THREE.CylinderGeometry(0.34, 0.34, 1.3, 32), ss, [0, 0.36 + 0.65, 0]);
  add(sens, new THREE.CylinderGeometry(0.28, 0.28, 0.5, 32), plastic, [0, 1.66 + 0.25, 0]);
  add(sens, new THREE.CylinderGeometry(0.16, 0.16, 0.5, 20), ss, [0, -0.25, 0]);
  anchors.sensor = sens.position.clone().add(new THREE.Vector3(0.34, 1.4, 0));
  explode.push([sens.position.clone().add(new THREE.Vector3(0, -0.5, 0)), new THREE.Vector3(sens.position.x, PT, sens.position.z)]);

  // ---- 5. compact PLC module, 8 I/O: housing, terminal strip, status LED ----
  const plc = new THREE.Group(); plc.position.set(3.9, PT + 2.3, 0.2); g.add(plc);
  add(plc, new THREE.BoxGeometry(3.2, 1.2, 2.4), plastic, [0, 0.6, 0]);
  for (let i = 0; i < 8; i++) add(plc, new THREE.BoxGeometry(0.3, 0.3, 0.42), black, [-1.3 + i * 0.37, 1.2 + 0.15, 0.9]);
  for (let i = 0; i < 8; i++) add(plc, new THREE.CylinderGeometry(0.07, 0.07, 0.1, 12), ss, [-1.3 + i * 0.37, 1.2 + 0.32, 0.9]);
  add(plc, new THREE.BoxGeometry(2.4, 0.04, 0.9), black, [0, 1.22, -0.45]);
  add(plc, new THREE.BoxGeometry(0.16, 0.06, 0.16), lime, [-1.0, 1.24, -0.3]);
  anchors.plc = plc.position.clone().add(new THREE.Vector3(1.6, 0.9, -0.6));
  explode.push([plc.position.clone(), new THREE.Vector3(plc.position.x, PT, plc.position.z)]);

  // ---- 7 and 8. 6 mm polyurethane tubing with push-to-connect elbows ----
  const tubeR = 0.236 / 2;
  const t1 = new THREE.CatmullRomCurve3([
    valve.position.clone().add(new THREE.Vector3(0.9, 1.2 + 0.1, 0.4)),
    valve.position.clone().add(new THREE.Vector3(1.4, 1.9, 0.2)),
    cyl.position.clone().add(new THREE.Vector3(-BODY_L / 2 + 0.45, 2.6, 1.6)),
    cyl.position.clone().add(new THREE.Vector3(-BODY_L / 2 + 0.45, 1.95, 0)),
  ]);
  add(g, new THREE.TubeGeometry(t1, 60, tubeR, 12, false), tubeMat);
  const elbow = (pos, rotY) => {
    const e = new THREE.Group(); e.position.copy(pos); e.rotation.y = rotY; g.add(e);
    add(e, new THREE.CylinderGeometry(0.22, 0.22, 0.5, 20), ss, [0, 0.25, 0]);
    add(e, new THREE.CylinderGeometry(0.2, 0.2, 0.5, 20), plastic, [0.25, 0.5, 0], [0, 0, Math.PI / 2]);
    add(e, new THREE.SphereGeometry(0.2, 20, 12), plastic, [0, 0.5, 0]);
    return e;
  };
  elbow(valve.position.clone().add(new THREE.Vector3(0.9, 1.2, 0.4)), 0);
  elbow(cyl.position.clone().add(new THREE.Vector3(-BODY_L / 2 + 0.45, 1.85, 0)), Math.PI / 2);
  // spare elbows and a coil of tubing on the plate corner
  elbow(new THREE.Vector3(4.6, PT, 3.0), 0.4);
  elbow(new THREE.Vector3(5.2, PT, 2.3), -0.9);
  const coilPts = [];
  for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 4; coilPts.push(new THREE.Vector3(-4.4 + 0.9 * Math.cos(a), PT + 0.14 + i * 0.0025, 2.5 + 0.9 * Math.sin(a))); }
  add(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 240, tubeR, 10, false), tubeMat);
  anchors.tubing = new THREE.Vector3(-5.3, PT + 0.2, 2.5);
  anchors.fittings = new THREE.Vector3(5.2, PT + 0.5, 2.3);

  return {
    group: g, anchors, explode,
    dims: {
      length: [new THREE.Vector3(-PL / 2, 0, PW / 2), new THREE.Vector3(PL / 2, 0, PW / 2)],
      width: [new THREE.Vector3(PL / 2, 0, PW / 2), new THREE.Vector3(PL / 2, 0, -PW / 2)],
      thick: [new THREE.Vector3(PL / 2, 0, PW / 2), new THREE.Vector3(PL / 2, PT, PW / 2)],
    },
  };
}
