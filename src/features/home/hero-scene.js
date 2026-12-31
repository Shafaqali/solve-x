import {
  Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, Float32BufferAttribute,
  PointsMaterial, Points, Group, LineBasicMaterial, Line, Vector3,
} from "three";

// A transparent layer of slow-moving light traces. The photograph stays visible
// if WebGL is unavailable, reduced motion is selected, or this chunk cannot load.
export function createHeroScene(host, hero) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
  } catch { return () => {}; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(50, 1, .1, 60);
  camera.position.z = 14;
  const group = new Group();
  group.position.set(4, -1, 0);
  scene.add(group);
  const resources = [];
  const positions = [];
  const count = innerWidth < 700 ? 72 : 160;
  for (let i = 0; i < count; i++) {
    const t = i / count;
    positions.push((t - .5) * 20, Math.sin(t * 8) * 1.8 + Math.cos(i * 2.4) * 1.4, Math.sin(i * 1.7) * 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  const material = new PointsMaterial({ color: 0x9ad4ff, size: .024, transparent: true, opacity: .5, depthWrite: false });
  group.add(new Points(geometry, material));
  resources.push(geometry, material);
  for (let strand = 0; strand < 4; strand++) {
    const points = Array.from({ length: 80 }, (_, i) => {
      const t = i / 79;
      return new Vector3((t - .5) * 20, Math.sin(t * 7 + strand * .2) * (1.2 + strand * .12), -strand * .5);
    });
    const lineGeometry = new BufferGeometry().setFromPoints(points);
    const lineMaterial = new LineBasicMaterial({ color: 0x3396ff, transparent: true, opacity: .1, depthWrite: false });
    group.add(new Line(lineGeometry, lineMaterial));
    resources.push(lineGeometry, lineMaterial);
  }

  let visible = true, disposed = false, lastTime = 0, elapsed = 0;
  const pointer = { x: 0, y: 0 };
  const draw = time => {
    if (disposed || time - lastTime < 32) return;
    elapsed += Math.min((time - lastTime) / 1000, .05);
    lastTime = time;
    group.rotation.z = Math.sin(elapsed * .12) * .035;
    group.position.y += (-1 + Math.sin(elapsed * .2) * .2 + pointer.y * .15 - group.position.y) * .035;
    camera.position.x += (pointer.x * .2 - camera.position.x) * .025;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  const sync = () => renderer.setAnimationLoop(visible && !document.hidden && !disposed ? draw : null);
  const resize = () => {
    if (!host.clientWidth || !host.clientHeight) return;
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    renderer.render(scene, camera);
  };
  const move = event => {
    const rect = hero.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width - .5) * 2;
    pointer.y = ((event.clientY - rect.top) / rect.height - .5) * 2;
  };
  const reset = () => { pointer.x = pointer.y = 0; };
  const lost = event => { event.preventDefault(); renderer.setAnimationLoop(null); };
  const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); });
  const sizeObserver = new ResizeObserver(resize);
  observer.observe(hero);
  sizeObserver.observe(host);
  document.addEventListener("visibilitychange", sync);
  hero.addEventListener("pointermove", move, { passive: true });
  hero.addEventListener("pointerleave", reset);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  resize();
  sync();
  return () => {
    disposed = true;
    observer.disconnect();
    sizeObserver.disconnect();
    document.removeEventListener("visibilitychange", sync);
    hero.removeEventListener("pointermove", move);
    hero.removeEventListener("pointerleave", reset);
    renderer.domElement.removeEventListener("webglcontextlost", lost);
    renderer.setAnimationLoop(null);
    resources.forEach(resource => resource.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
