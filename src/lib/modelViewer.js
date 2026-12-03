import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Imported only after an explicit request to explore a single project.
export function createModelViewer({ container, url, direction, label, helpId, signal, onProgress, onFailure }) {
  // Match the source render's AgX colour response for the pistol only.
  const isPistol = /pistola-futurista/.test(url);
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  } catch {
    throw new Error('Este navegador no pudo iniciar WebGL. Podés seguir viendo la animación.');
  }
  const canvas = renderer.domElement;
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `Modelo 3D interactivo de ${label}`);
  canvas.setAttribute('aria-describedby', helpId);
  canvas.style.touchAction = 'none';
  container.appendChild(canvas);
  renderer.setClearColor(0x050505, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = isPistol ? THREE.AgXToneMapping : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = isPistol ? 0.85 : 1.1;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, /ruinas/.test(url) || container.clientWidth < 600 ? 1 : 1.5));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = false;
  controls.autoRotate = false;
  controls.enablePan = false;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.75;
  controls.minPolarAngle = 0.04;
  controls.maxPolarAngle = Math.PI - 0.04;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x888888, isPistol ? 0.7 : 1.3));
  const key = new THREE.DirectionalLight(0xffffff, isPistol ? 2 : 2.8);
  key.position.set(3, 6, 5);
  scene.add(key);
  const fill = new THREE.DirectionalLight(isPistol ? 0xffffff : 0xc6ddff, isPistol ? 0.7 : 1.3);
  fill.position.set(-4, 3, -4);
  scene.add(fill);

  let disposed = false, model = null, environment = null, frame = 0, visible = false;
  let radius = 1, center = new THREE.Vector3(), fitDistance = 1, renderCount = 0;
  let warmedFrames = 0, slowFrames = [];
  const initialDirection = new THREE.Vector3(...direction).normalize();
  const dead = () => disposed || signal.aborted;
  const abortError = () => new DOMException('Carga cancelada', 'AbortError');

  function releaseObject(root) {
    const geometries = new Set(), materials = new Set(), textures = new Set(), bitmaps = new Set();
    root.traverse((object) => {
      if (object.isInstancedMesh) object.dispose();
      if (object.geometry) geometries.add(object.geometry);
      for (const material of (Array.isArray(object.material) ? object.material : [object.material])) {
        if (!material) continue;
        materials.add(material);
        for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
      }
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach((material) => material.dispose());
    textures.forEach((texture) => {
      if (texture.source?.data?.close) bitmaps.add(texture.source.data);
      texture.dispose();
    });
    bitmaps.forEach((bitmap) => bitmap.close());
  }

  function requestRender() {
    if (dead() || !model || !visible || document.hidden || frame) return;
    const requestedAt = performance.now();
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (dead() || !visible || document.hidden) return;
      const start = performance.now();
      const schedulingDelay = Math.max(0, start - requestedAt - 20);
      renderer.render(scene, camera);
      canvas.dataset.renderCount = String(++renderCount);
      canvas.dataset.drawCalls = String(renderer.info.render.calls);
      canvas.dataset.triangles = String(renderer.info.render.triangles);
      // A sustained expensive submission is a reason to offer the already available GIF.
      // Warm-up/shader compilation is deliberately excluded.
      if (/ruinas/.test(url) && warmedFrames++ > 2) {
        slowFrames.push(performance.now() - start + schedulingDelay);
        if (slowFrames.length > 8) slowFrames.shift();
        if (slowFrames.length === 8 && slowFrames.filter((ms) => ms > 65).length >= 6) {
          fail(new Error('La interacción 3D no resulta fluida en este equipo. Conservamos la vista animada para que puedas recorrer el proyecto.'));
        }
      }
    });
  }

  function reset() {
    if (dead() || !model) return;
    const halfFov = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * Math.min(1, camera.aspect));
    fitDistance = radius / Math.sin(halfFov) * 1.1;
    controls.target.copy(center);
    camera.position.copy(center).addScaledVector(initialDirection, fitDistance);
    controls.minDistance = radius * 0.65;
    controls.maxDistance = fitDistance * 3.5;
    camera.near = radius / 1000;
    camera.far = controls.maxDistance + radius * 20;
    camera.updateProjectionMatrix();
    controls.update();
    requestRender();
  }

  function resize() {
    if (dead()) return;
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(Math.round(width), Math.round(height), false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    reset();
  }

  function onKey(event) {
    if (!model || event.altKey || event.ctrlKey || event.metaKey) return;
    const offset = camera.position.clone().sub(controls.target);
    const spherical = new THREE.Spherical().setFromVector3(offset);
    if (event.key === 'ArrowLeft') spherical.theta -= 0.12;
    else if (event.key === 'ArrowRight') spherical.theta += 0.12;
    else if (event.key === 'ArrowUp') spherical.phi -= 0.12;
    else if (event.key === 'ArrowDown') spherical.phi += 0.12;
    else if (event.key === '+' || event.key === '=') spherical.radius *= 0.9;
    else if (event.key === '-') spherical.radius *= 1.1;
    else if (event.key === 'Home') { event.preventDefault(); reset(); return; }
    else return;
    event.preventDefault();
    spherical.radius = THREE.MathUtils.clamp(spherical.radius, controls.minDistance, controls.maxDistance);
    spherical.phi = THREE.MathUtils.clamp(spherical.phi, controls.minPolarAngle, controls.maxPolarAngle);
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
    controls.update();
  }

  function fail(error) {
    if (dead()) return;
    dispose();
    onFailure(error);
  }
  const onContextLost = (event) => { event.preventDefault(); fail(new Error('Se perdió la conexión con el visor 3D. Podés continuar con la animación.')); };
  const onVisibility = () => {
    if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
    else requestRender();
  };
  controls.addEventListener('change', requestRender);
  canvas.addEventListener('keydown', onKey);
  canvas.addEventListener('webglcontextlost', onContextLost);
  document.addEventListener('visibilitychange', onVisibility);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
    if (visible) requestRender();
  }, { threshold: 0 });
  intersectionObserver.observe(container);

  function dispose() {
    if (disposed) return;
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    signal.removeEventListener('abort', dispose);
    controls.removeEventListener('change', requestRender);
    canvas.removeEventListener('keydown', onKey);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    controls.dispose();
    if (model) { scene.remove(model); releaseObject(model); model = null; }
    scene.environment = null;
    environment?.dispose();
    environment = null;
    scene.clear();
    renderer.renderLists.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }
  signal.addEventListener('abort', dispose, { once: true });

  const ready = (async () => {
    if (dead()) throw abortError();
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error('No pudimos cargar el modelo 3D. La animación sigue disponible.');
    const total = Number(response.headers.get('Content-Length'));
    let bytes;
    if (response.body) {
      const reader = response.body.getReader(), chunks = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (dead()) { await reader.cancel(); throw abortError(); }
        chunks.push(value); received += value.byteLength;
        if (total && !dead()) onProgress(Math.min(99, Math.round(received / total * 100)));
      }
      bytes = new Uint8Array(received);
      let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    } else bytes = new Uint8Array(await response.arrayBuffer());
    if (dead()) throw abortError();
    const gltf = await new GLTFLoader().parseAsync(bytes.buffer, '');
    if (dead()) { releaseObject(gltf.scene); throw abortError(); }
    model = gltf.scene;
    scene.add(model);
    model.updateMatrixWorld(true);
    model.traverse((object) => { if (object.isInstancedMesh) object.computeBoundingBox(); });
    const box = new THREE.Box3().setFromObject(model, true);
    if (box.isEmpty()) throw new Error('El archivo no contiene un modelo visible. Podés ver la animación.');
    center = box.getCenter(new THREE.Vector3());
    radius = Math.max(box.getSize(new THREE.Vector3()).length() / 2, 0.001);
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    try { environment = pmrem.fromScene(room, 0.04); scene.environment = environment.texture; }
    finally { room.dispose(); pmrem.dispose(); }
    resize();
    requestRender();
    return canvas;
  })();
  return { ready, reset, dispose };
}

