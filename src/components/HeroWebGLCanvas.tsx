import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Custom GLSL WebGL Atmosphere tailored for a luminous Alabaster White canvas.
 * Pauses automatically via IntersectionObserver when scrolled out of view so
 * lower sections enjoy 100% of the CPU/GPU frame budget.
 */
export function HeroWebGLCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isInView = true;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        42,
        container.clientWidth / Math.max(container.clientHeight, 1),
        0.1,
        100
      );
      camera.position.set(0, 0, 6.4);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(container.clientWidth, container.clientHeight);
      container.appendChild(renderer.domElement);

      const waveGeo = new THREE.PlaneGeometry(14, 9, 56, 36);
      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      };

      const waveMat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        wireframe: true,
        vertexShader: `
          uniform float uTime;
          uniform vec2 uMouse;
          varying float vElevation;
          varying vec2 vUv;

          void main() {
            vUv = uv;
            vec3 pos = position;
            float distToCursor = distance(pos.xy * 0.18, uMouse * 0.8);
            float waveA = sin(pos.x * 0.72 + uTime * 0.45) * cos(pos.y * 0.62 + uTime * 0.32) * 0.32;
            float waveB = sin(pos.x * 1.35 - uTime * 0.25 + pos.y * 0.85) * 0.13;
            float ripple = exp(-distToCursor * 2.1) * sin(distToCursor * 7.0 - uTime * 2.1) * 0.20;
            pos.z += waveA + waveB + ripple;
            vElevation = pos.z;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          varying float vElevation;
          varying vec2 vUv;

          void main() {
            float edgeFade = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x) *
                             smoothstep(0.0, 0.24, vUv.y) * smoothstep(1.0, 0.76, vUv.y);
            vec3 bronze = vec3(0.55, 0.43, 0.30);
            vec3 vermilion = vec3(0.76, 0.25, 0.15);
            float crest = smoothstep(-0.3, 0.45, vElevation);
            vec3 col = mix(bronze, vermilion, crest * 0.55);
            float alpha = (0.042 + crest * 0.062) * edgeFade;
            gl_FragColor = vec4(col, alpha);
          }
        `,
      });

      const waveMesh = new THREE.Mesh(waveGeo, waveMat);
      waveMesh.rotation.x = -0.42;
      waveMesh.position.y = -0.4;
      scene.add(waveMesh);

      const rig = new THREE.Group();
      scene.add(rig);

      const torusGeo = new THREE.TorusKnotGeometry(1.42, 0.012, 132, 10, 2, 3);
      const torusMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#9c7a52'),
        transparent: true,
        opacity: 0.18,
      });
      const knot = new THREE.Mesh(torusGeo, torusMat);
      knot.position.set(2.15, 0.18, -0.8);
      rig.add(knot);

      const count = 72;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 3;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: '#b84b31',
        size: 0.032,
        transparent: true,
        opacity: 0.26,
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };

      const onPointerMove = (e: MouseEvent) => {
        if (!isInView) return;
        targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
        targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      };

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth;
        const h = Math.max(container.clientHeight, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const clock = new THREE.Clock();

      const renderLoop = () => {
        if (!isInView) {
          frameId = 0;
          return;
        }
        const elapsed = clock.getElapsedTime();
        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

        uniforms.uTime.value = prefersReducedMotion ? 0 : elapsed;
        uniforms.uMouse.value.set(currentPointer.x, currentPointer.y);

        if (!prefersReducedMotion) {
          knot.rotation.y = elapsed * 0.14 + currentPointer.x * 0.22;
          knot.rotation.x = elapsed * 0.09 + currentPointer.y * 0.16;
          particles.rotation.y = elapsed * 0.025 + currentPointer.x * 0.06;
        }

        rig.position.x = currentPointer.x * 0.18;
        rig.position.y = currentPointer.y * 0.14;

        renderer?.render(scene, camera);
        if (!prefersReducedMotion && isInView) {
          frameId = requestAnimationFrame(renderLoop);
        }
      };

      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          isInView = visible;
          if (visible && !prefersReducedMotion && frameId === 0) {
            frameId = requestAnimationFrame(renderLoop);
          } else if (!visible && frameId !== 0) {
            cancelAnimationFrame(frameId);
            frameId = 0;
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(container);

      window.addEventListener('mousemove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize);

      renderLoop();

      return () => {
        observer.disconnect();
        if (frameId !== 0) cancelAnimationFrame(frameId);
        window.removeEventListener('mousemove', onPointerMove);
        window.removeEventListener('resize', onResize);
        waveGeo.dispose();
        waveMat.dispose();
        torusGeo.dispose();
        torusMat.dispose();
        pGeo.dispose();
        pMat.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90"
    />
  );
}
