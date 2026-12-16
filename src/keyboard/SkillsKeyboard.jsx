// 3D skills keyboard. Geometry, key layout, press depth, materials, input model and sounds
// follow Naresh Khatri's 3d-portfolio keyboard (MIT). Changes: straight front-facing camera,
// fixed in place (no scroll-driven motion), rendered inside the Skills section only.
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createKeyInput, isTypingTarget } from "./input.js";
import { useKeyboardSounds } from "./useKeyboardSounds.js";

// Geometry contract of assets/keyboard/keycaps.glb, in key-width units (from the original scene.ts).
const KIT = { pitch: 1.04468, keyY: 1.21117, keyHeight: 0.7629, logoY: 0.13985, keyTop: 0.13102987408638,
  cutX: 3.189, cutZ: 2.053, halfW: 3.67448, halfD: 2.57744 };
const MODEL_URL = `${import.meta.env.BASE_URL}assets/keyboard/keycaps.glb`;
const PRESS_DEPTH = -KIT.keyHeight * 0.6;
// Front edge raised toward the viewer (user request) — a fixed pose, never animated.
const BOARD_TILT = THREE.MathUtils.degToRad(22);

function useLayout(count, columns) {
  return useMemo(() => {
    const cols = Math.min(columns, count);
    const rows = Math.ceil(count / cols);
    const innerX = KIT.cutX + (cols - 6) * KIT.pitch / 2;
    const innerZ = KIT.cutZ + (rows - 4) * KIT.pitch / 2;
    return { cols, rows, innerX, innerZ,
      outerX: innerX + KIT.halfW - KIT.cutX, outerZ: innerZ + KIT.halfD - KIT.cutZ };
  }, [count, columns]);
}

/** 9-slice the GLB case so it wraps any grid size, as the original Spline case did. */
function KeyboardCase({ gltf, layout }) {
  const material = useMemo(() => new THREE.MeshStandardMaterial({ color: "#171819", roughness: 0.64, metalness: 0.05 }), []);
  const parts = useMemo(() => {
    const out = [];
    gltf.scene.traverse((node) => {
      const m = /^case[ _](\d)(\d)$/.exec(node.name);
      if (!m || !node.isMesh) return;
      const col = +m[1], row = +m[2];
      const dx = layout.innerX - KIT.cutX, dz = layout.innerZ - KIT.cutZ;
      const position = [col === 0 ? -dx : col === 2 ? dx : 0, 0, row === 0 ? -dz : row === 2 ? dz : 0];
      const scale = [col === 1 ? layout.innerX / KIT.cutX : 1, 1, row === 1 ? layout.innerZ / KIT.cutZ : 1];
      out.push({ key: node.name, geometry: node.geometry, position, scale });
    });
    return out;
  }, [gltf, layout]);
  return parts.map((p) => (
    <mesh key={p.key} geometry={p.geometry} material={material} position={p.position} scale={p.scale} castShadow receiveShadow />
  ));
}

function Key({ keyData, geometry, register }) {
  const group = useRef();
  const anim = useRef({ from: 0, to: 0, t0: 0, dur: 0.1 });
  const texture = useLoader(THREE.TextureLoader, keyData.skill.icon);
  useMemo(() => { texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 8; }, [texture]);
  const capMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: keyData.skill.color, roughness: 0.34, clearcoat: 0.12, clearcoatRoughness: 0.38,
    emissive: keyData.skill.color, emissiveIntensity: 0,
  }), [keyData.skill.color]);
  const logoMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: texture, transparent: true, roughness: 0.6, color: "#ffffff", depthWrite: false,
  }), [texture]);
  useEffect(() => register(keyData.id, (pressed) => {
    const y = group.current ? group.current.position.y : 0;
    anim.current = { from: y, to: pressed ? PRESS_DEPTH : 0, t0: performance.now() / 1000, dur: 0.1 };
    capMaterial.emissiveIntensity = pressed ? 0.7 : 0;
  }), [keyData.id, register, capMaterial]);
  useFrame(() => {
    const a = anim.current; if (!group.current) return;
    const k = Math.min(1, (performance.now() / 1000 - a.t0) / a.dur);
    const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; // easeInOut
    group.current.position.y = a.from + (a.to - a.from) * e;
  });
  return (
    <group position={keyData.position}>
      <group ref={group}>
        <mesh geometry={geometry} material={capMaterial} castShadow receiveShadow userData={{ keyId: keyData.id }} />
        <mesh position={[0, KIT.logoY, 0]} rotation={[-Math.PI / 2, 0, 0]} material={logoMaterial} raycast={() => null}>
          <planeGeometry args={[0.52 * (keyData.skill.iconScale ?? 1), 0.52 * (keyData.skill.iconScale ?? 1)]} />
        </mesh>
      </group>
    </group>
  );
}

/** Straight, front-facing camera that fits the board to the canvas — never moves with scroll. */
function FitCamera({ layout }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    const boardW = (layout.outerX * 2 + 0.6) * (aspect < 1.4 ? 1.18 : 1.05);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
    const distW = (boardW / 2) / Math.tan(hFov / 2);
    const distH = (layout.outerZ * 2 + 1.0) * 0.6 / Math.tan(vFov / 2);
    const dist = Math.max(distW, distH);
    const tilt = THREE.MathUtils.degToRad(52); // looking down at the desk, no yaw/roll = straight
    camera.position.set(0, Math.sin(tilt) * dist + 0.6, Math.cos(tilt) * dist + 0.15);
    camera.lookAt(0, 0.6, 0.15);
    camera.updateProjectionMatrix();
  }, [camera, size, layout]);
  return null;
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.55;
    return () => { env.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return null;
}

function Board({ skills, columns, onSelect, onPress }) {
  const gltf = useLoader(GLTFLoader, MODEL_URL);
  const layout = useLayout(skills.length, columns);
  const playSound = useKeyboardSounds();
  const keycap = useMemo(() => gltf.scene.getObjectByName("keycap").geometry, [gltf]);
  const keys = useMemo(() => skills.map((skill, index) => ({
    id: skill.name, skill,
    position: [(index % layout.cols - (layout.cols - 1) / 2) * KIT.pitch, KIT.keyY,
      (Math.floor(index / layout.cols) - (layout.rows - 1) / 2) * KIT.pitch],
  })), [skills, layout]);
  const input = useMemo(() => createKeyInput(keys, layout.cols), [keys, layout.cols]);
  const animators = useRef(new Map());
  const register = useMemo(() => (id, fn) => { animators.current.set(id, fn); return () => animators.current.delete(id); }, []);
  const heldKeys = useRef([]);

  useEffect(() => input.subscribe((key, pressed) => {
    animators.current.get(key.id)?.(pressed);
    heldKeys.current = heldKeys.current.filter((h) => h !== key);
    if (pressed) heldKeys.current.push(key);
    onSelect(heldKeys.current.at(-1)?.skill ?? null); // latest still-held key wins
    playSound(pressed);
    if (pressed) onPress?.(key.skill);
  }), [input, playSound, onSelect, onPress]);

  useEffect(() => {
    const down = (e) => {
      if (e.defaultPrevented || e.repeat || e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
      const key = input.shortcuts.get(e.code);
      if (key) input.press(`key:${e.code}`, key.id);
    };
    const up = (e) => input.release(`key:${e.code}`);
    const release = () => input.releaseAll();
    const pointerUp = (e) => input.release(`pointer:${e.pointerId}`);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    window.addEventListener("blur", release);
    window.addEventListener("pointerup", pointerUp);
    window.addEventListener("pointercancel", pointerUp);
    return () => {
      window.removeEventListener("keydown", down); window.removeEventListener("keyup", up);
      window.removeEventListener("blur", release); window.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("pointercancel", pointerUp);
    };
  }, [input]);

  // Exposes key centres in viewport pixels (used by the preview-recording script only).
  const { camera, gl, scene } = useThree();
  useEffect(() => {
    window.__kbKeyScreen = () => {
      const rect = gl.domElement.getBoundingClientRect(); const out = {}; const v = new THREE.Vector3();
      scene.traverse((o) => { if (o.userData?.keyId) { o.getWorldPosition(v); v.y += 0.05; v.project(camera);
        out[o.userData.keyId] = [rect.left + (v.x + 1) / 2 * rect.width, rect.top + (1 - v.y) / 2 * rect.height]; } });
      return out;
    };
    return () => { delete window.__kbKeyScreen; };
  }, [camera, gl, scene]);
  const idOf = (e) => e.object.userData.keyId;
  return (
    <group rotation={[BOARD_TILT, 0, 0]} position={[0, 0.2, 0]}>
    <group position={[0, -(KIT.keyY + KIT.keyTop) / 2 + 0.6, 0]}>
      <FitCamera layout={layout} />
      <KeyboardCase gltf={gltf} layout={layout} />
      <group
        onPointerOver={(e) => { e.stopPropagation(); if (e.pointerType === "mouse") input.press("hover", idOf(e)); }}
        onPointerOut={(e) => { input.release("hover", idOf(e)); }}
        onPointerDown={(e) => { e.stopPropagation(); input.press(`pointer:${e.pointerId}`, idOf(e)); }}
        onPointerUp={(e) => { input.release(`pointer:${e.pointerId}`); }}
      >
        {keys.map((k) => <Key key={k.id} keyData={k} geometry={keycap} register={register} />)}
      </group>
    </group>
    </group>
  );
}

export default function SkillsKeyboard({ skills, columns = 7, onSelect, onPress }) {
  const [ready, setReady] = useState(false);
  return (
    <div className={`kb-canvas ${ready ? "is-ready" : ""}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 30, near: 0.1, far: 100, position: [0, 10, 8] }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.LinearToneMapping, toneMappingExposure: 0.9 }}
        onCreated={() => setReady(true)}
        style={{ touchAction: "pan-y" }}
      >
        <Environment />
        <ambientLight intensity={0.25} />
        <directionalLight position={[-5, 9, 5]} intensity={2.6} castShadow shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-8} shadow-camera-right={8} shadow-camera-top={8} shadow-camera-bottom={-8} shadow-bias={-0.0004} />
        <directionalLight position={[5, 6, 7]} intensity={0.35} />
        <Suspense fallback={null}>
          <Board skills={skills} columns={columns} onSelect={onSelect} onPress={onPress} />
        </Suspense>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.7, 0]} receiveShadow>
          <planeGeometry args={[40, 40]} />
          <shadowMaterial opacity={0.35} />
        </mesh>
      </Canvas>
    </div>
  );
}
