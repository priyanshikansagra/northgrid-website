'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Scene() {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Soft gradient backdrop
    const c = document.createElement('canvas'); c.width = 4; c.height = 512;
    const g = c.getContext('2d').createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, '#E4DEFF'); g.addColorStop(0.55, '#F6EBFF'); g.addColorStop(1, '#FFE2D2');
    const cg = c.getContext('2d'); cg.fillStyle = g; cg.fillRect(0, 0, 4, 512);
    scene.background = new THREE.CanvasTexture(c);
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;

    // Coloured orbs behind the glass, so there is something to refract
    const orbs = [[0x6B5BFF, -3, 1.5, -3, 1.6], [0xFF8FB1, 3.2, -1.2, -3.5, 1.9], [0xFFB38A, 0, -3, -4, 1.4]].map(([col, x, y, z, r]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 48), new THREE.MeshBasicMaterial({ color: col }));
      m.position.set(x, y, z); m.userData = { x, y }; scene.add(m); return m;
    });

    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, thickness: 1.4, roughness: 0.06, ior: 1.45, iridescence: 0.6, iridescenceIOR: 1.3, envMapIntensity: 1.4, clearcoat: 1 });
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.15, 0.38, 240, 36, 2, 3), glass);
    scene.add(knot);

    const COUNT = 26, shards = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.22, 0), glass, COUNT);
    const seeds = Array.from({ length: COUNT }, () => ({ r: 2.6 + Math.random() * 2.6, a: Math.random() * 6.28, y: (Math.random() - 0.5) * 5, s: 0.5 + Math.random() * 1.2, sp: 0.1 + Math.random() * 0.25 }));
    scene.add(shards);
    const dummy = new THREE.Object3D();

    const st = { p: 0, boost: 0 };
    window.__ng = st;
    const mouse = { x: 0, y: 0 };
    const onMove = (e) => { mouse.x = e.clientX / window.innerWidth - 0.5; mouse.y = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener('mousemove', onMove);
    const trig = ScrollTrigger.create({ trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => { st.p = s.progress; } });
    const onResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf, sp = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = reduce ? 0 : clock.getElapsedTime();
      const mobile = window.innerWidth < 800;
      sp += (st.p - sp) * 0.06;

      knot.rotation.x = sp * 9 + t * 0.15 + mouse.y * 0.8;
      knot.rotation.y = sp * 12 + t * 0.2 + mouse.x * 0.8;
      knot.position.x = mobile ? 0 : Math.sin(sp * Math.PI * 3) * 2.8;
      knot.position.y = Math.cos(sp * Math.PI * 2) * 0.7 + Math.sin(t * 0.8) * 0.12;
      knot.scale.setScalar((mobile ? 0.65 : 1) * (1 + 0.3 * Math.sin(sp * Math.PI * 5) + st.boost * 0.5));

      seeds.forEach((d, i) => {
        const a = d.a + t * d.sp + sp * 6, r = d.r * (1 + st.boost * 0.6);
        dummy.position.set(knot.position.x + Math.cos(a) * r, d.y + Math.sin(t * d.s + i) * 0.25, Math.sin(a) * r * 0.6);
        dummy.rotation.set(t * d.s, a, i); dummy.scale.setScalar(d.s * (mobile ? 0.7 : 1));
        dummy.updateMatrix(); shards.setMatrixAt(i, dummy.matrix);
      });
      shards.instanceMatrix.needsUpdate = true;

      orbs.forEach((o, i) => { o.position.x = o.userData.x + Math.sin(t * 0.3 + i) * 0.8 - mouse.x * (i + 1); o.position.y = o.userData.y + Math.cos(t * 0.25 + i) * 0.6 + sp * (i % 2 ? 3 : -3); });
      camera.position.x += (mouse.x * 1.0 - camera.position.x) * 0.05;
      camera.position.y += (-mouse.y * 0.7 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf); trig.kill();
      window.removeEventListener('mousemove', onMove); window.removeEventListener('resize', onResize);
      pm.dispose(); renderer.dispose(); el.removeChild(renderer.domElement); delete window.__ng;
    };
  }, []);

  return <div ref={mount} className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true" />;
}