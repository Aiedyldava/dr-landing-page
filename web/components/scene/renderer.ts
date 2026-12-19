import { Mesh, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { makeMark } from "./mark";

export function mountScene(canvas: HTMLCanvasElement, onReady: (ready: boolean) => void) {
  const gl = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  if (!gl) return;

  const renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 900 / 790, 0.1, 100);
  camera.position.z = 17;
  const model = makeMark();
  scene.add(model);

  let visible = false,
    frame = 0,
    previous = 0,
    elapsed = 0;
  let px = 0,
    py = 0,
    dragging = false,
    lastX = 0,
    startX = 0,
    turn = 0,
    velocity = 0;
  let yaw = 0,
    pitch = 0,
    scroll = 0;
  const signal = new AbortController();
  const listen = { signal: signal.signal };
  const fit = () => {
    const width = Math.min(canvas.clientWidth * Math.min(devicePixelRatio, 2), 1500);
    renderer.setSize(width, width / camera.aspect, false);
  };
  fit();
  const resize = new ResizeObserver(fit);
  resize.observe(canvas);

  function render(now: number) {
    const delta = Math.min((now - previous) / 1000, 0.05);
    if (delta < 1 / 61) {
      frame = requestAnimationFrame(render);
      return;
    }
    previous = now;
    elapsed += delta;
    if (!dragging) {
      turn += velocity * delta;
      velocity *= Math.exp(-delta * 4);
      // Gradually settle with the front of the mark facing the reader.
      const rest = Math.round(turn / (Math.PI * 2)) * (Math.PI * 2);
      turn += (rest - turn) * (1 - Math.exp(-2.2 * delta));
    }
    const ease = 1 - Math.exp(-delta * 6);
    yaw += (turn + px * 0.26 - yaw) * (dragging ? 0.4 : ease);
    pitch += (py * 0.2 - pitch) * ease;
    const t = elapsed;
    model.rotation.set(
      0.19 + 0.071 * Math.sin(0.74 * t) + pitch,
      -0.4 + yaw + 0.16 * Math.sin(t * 0.6) + scroll * 0.94,
      0.12 + 0.046 * Math.sin(0.52 * t) - scroll * 0.28,
    );
    model.position.y = 0.092 * Math.sin(1.17 * t);
    model.children[1].position.y = scroll * 0.97;
    model.children[2].position.x = scroll * 1.05;
    model.children[2].position.y = -scroll * 0.52;
    renderer.render(scene, camera);
    frame = requestAnimationFrame(render);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || gl?.isContextLost()) return;
    previous = performance.now() - 20;
    render(performance.now());
    onReady(true);
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  visibility.observe(canvas);
  document.addEventListener("visibilitychange", refresh, listen);
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      onReady(false);
      cancelAnimationFrame(frame);
    },
    listen,
  );
  canvas.addEventListener("webglcontextrestored", refresh, listen);

  const syncScroll = () => {
    scroll = Math.max(0, Math.min(1, window.scrollY / innerHeight));
  };
  syncScroll();
  window.addEventListener("scroll", syncScroll, { ...listen, passive: true });
  window.addEventListener(
    "pointermove",
    (e) => {
      if (!visible || e.pointerType === "touch") return;
      px = (e.clientX / innerWidth) * 2 - 1;
      py = (e.clientY / innerHeight) * 2 - 1;
    },
    listen,
  );
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      dragging = true;
      lastX = startX = e.clientX;
      velocity = 0;
    },
    listen,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!dragging || !e.isPrimary) return;
      const change = ((e.clientX - lastX) / canvas.clientWidth) * 6.3;
      lastX = e.clientX;
      turn += change;
      velocity = Math.max(-8, Math.min(8, change * 45));
    },
    listen,
  );
  function spin() {
    if (Math.abs(yaw - turn) < 1) turn += Math.PI * 2;
  }
  canvas.addEventListener(
    "pointerup",
    (e) => {
      if (dragging && Math.abs(e.clientX - startX) < 4) spin();
      dragging = false;
    },
    listen,
  );
  canvas.addEventListener(
    "lostpointercapture",
    () => {
      dragging = false;
    },
    listen,
  );
  canvas.addEventListener(
    "click",
    (e) => {
      if (e.detail === 0) spin();
    },
    listen,
  );
  canvas.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        spin();
      }
    },
    listen,
  );

  return () => {
    signal.abort();
    resize.disconnect();
    visibility.disconnect();
    cancelAnimationFrame(frame);
    model.traverse((m) => {
      if (m instanceof Mesh) {
        m.geometry.dispose();
        m.material.dispose();
      }
    });
    renderer.dispose();
  };
}
