"use client";
import { useEffect, useRef } from "react";
export default function Art() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let closed = false,
      dispose = () => {};
    if (!document.createElement("canvas").getContext("webgl2")) return;
    import("three").then((T) => {
      if (closed) return;
      const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(900, 900, false);
      el.append(renderer.domElement);
      const scene = new T.Scene(),
        cam = new T.OrthographicCamera(-5, 5, 5, -5, 0.1, 50);
      cam.position.z = 12;
      const knot = new T.Mesh(
        new T.TorusKnotGeometry(0.63, 0.21, 144, 12, 2, 3),
        new T.MeshNormalMaterial(),
      );
      const wire = new T.LineSegments(
        new T.WireframeGeometry(knot.geometry),
        new T.LineBasicMaterial({ color: 0x151515 }),
      );
      wire.position.set(3.45, 3, 0);
      const ring = new T.Mesh(
        new T.TorusGeometry(0.65, 0.27, 48, 96),
        new T.MeshStandardMaterial({
          color: 0x393735,
          roughness: 0.24,
          metalness: 0.45,
        }),
      );
      ring.position.set(-3.5, -2.58, 0);
      const sun = new T.DirectionalLight(0xffffff, 5);
      sun.position.set(-3, 5, 3);
      const rim = new T.DirectionalLight(0xffffff, 7);
      rim.position.set(3, -2, -2);
      scene.add(wire, ring, sun, rim, new T.AmbientLight(0xffffff, 0.8));
      let x = 0,
        y = 0,
        id = 0,
        visible = true;
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      function move(e: PointerEvent) {
        x = e.clientX / innerWidth - 0.5;
        y = e.clientY / innerHeight - 0.5;
      }
      function frame(t = 0) {
        const a = reduced.matches ? 0 : t / 2000;
        wire.rotation.set(0.4 + y, 0.3 + x, a * 0.23);
        ring.rotation.set(0.55 + y, 0.85 + x, 0.4 + Math.sin(a) * 0.25);
        ring.position.y = -2.58 + 0.12 * Math.sin(a);
        renderer.render(scene, cam);
        if (visible && !reduced.matches) id = requestAnimationFrame(frame);
      }
      const observer = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        cancelAnimationFrame(id);
        if (visible) frame(performance.now());
      });
      observer.observe(el);
      if (!reduced.matches) window.addEventListener("pointermove", move);
      dispose = () => {
        observer.disconnect();
        cancelAnimationFrame(id);
        window.removeEventListener("pointermove", move);
        renderer.domElement.remove();
        for (const mesh of [ring, knot, wire]) {
          mesh.geometry.dispose();
          mesh.material.dispose();
        }
        renderer.dispose();
      };
    });
    return () => {
      closed = true;
      dispose();
    };
  }, []);
  return (
    <div className="art" ref={ref}>
      <div className="disc" />
      <div className="orbit" />
      <div className="portrait">
        <img alt="Ashik S P" src="/ashik.webp" />
      </div>
      <span className="spark">✱</span>
      <b className="code">&lt;/&gt;</b>
    </div>
  );
}
