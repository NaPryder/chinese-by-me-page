"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Cinematic background scene: an abstract journey that begins at a purple
 * origin pin (Thailand) and flies forward through a field of drifting,
 * dissolving Chinese characters. The journey ends inside a glowing cluster
 * of large characters — the destination is the language itself.
 * Palette: InsightDeck (DESIGN.md) — teal primary, purple/pink accents.
 */
export default function JourneyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0f172a, 0.042);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );

    // ---------- helpers ----------
    const smoothstep = (x: number, a: number, b: number) => {
      const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
      return t * t * (3 - 2 * t);
    };

    const makeGlowTexture = () => {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const g = c.getContext("2d")!;
      const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(255,255,255,0.35)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    };

    const makeCharTexture = (char: string) => {
      const c = document.createElement("canvas");
      c.width = c.height = 256;
      const g = c.getContext("2d")!;
      g.font =
        "500 168px 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = "#ffffff";
      g.fillText(char, 128, 140);
      return new THREE.CanvasTexture(c);
    };

    const glowTex = makeGlowTexture();

    // ---------- lights ----------
    const ambient = new THREE.AmbientLight(0xa9bcd6, 0.55);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xf2fbf9, 0.7);
    keyLight.position.set(5, 9, 4);
    scene.add(keyLight);

    // ---------- map ground (abstract grid) ----------
    // const grid = new THREE.GridHelper(60, 60, 0x334155, 0x1e293b);
    // grid.position.y = -2.1;
    // (grid.material as THREE.Material).transparent = true;
    // (grid.material as THREE.Material).opacity = 0.32;
    // scene.add(grid);

    // ---------- journey anchors: Thailand -> destination ----------
    const start = new THREE.Vector3(-5.5, -1.1, 6);
    const end = new THREE.Vector3(4.6, 1.3, -13.5);

    // ---------- origin pin ----------
    const makePin = (color: number, pos: THREE.Vector3, scale = 1) => {
      const group = new THREE.Group();
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(0.13 * scale, 0.4 * scale, 18),
        new THREE.MeshStandardMaterial({
          color,
          roughness: 0.35,
          metalness: 0.15,
        })
      );
      cone.rotation.x = Math.PI;
      cone.position.y = 0.34 * scale;
      const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.085 * scale, 16, 16),
        new THREE.MeshStandardMaterial({
          color,
          roughness: 0.3,
          emissive: color,
          emissiveIntensity: 0.25,
        })
      );
      head.position.y = 0.56 * scale;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.26 * scale, 0.012, 10, 40),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.6 })
      );
      ring.rotation.x = -Math.PI / 2;
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTex,
          color,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      glow.scale.setScalar(1.6 * scale);
      glow.position.y = 0.3 * scale;
      group.add(cone, head, ring, glow);
      group.position.copy(pos);
      group.userData.ring = ring;
      return group;
    };

    // const startPin = makePin(0x9333ea, start, 0.9);
    // scene.add(startPin);

    // ---------- floating chinese characters (the heart of the scene) ----------
    const tints = [0x2dd4bf, 0xc084fc, 0xf472b6, 0xbcd0e5];
    const charSprites: THREE.Sprite[] = [];

    const addChar = (
      ch: string,
      pos: THREE.Vector3,
      scale: number,
      tint: number,
      baseOpacity: number,
      amp: number,
      seed: number
    ) => {
      const mat = new THREE.SpriteMaterial({
        map: makeCharTexture(ch),
        color: tint,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(pos);
      sprite.scale.setScalar(scale);
      sprite.userData = {
        phase: seed * 1.7,
        speed: 0.22 + (seed % 4) * 0.1,
        baseY: pos.y,
        baseX: pos.x,
        baseOpacity,
        amp,
      };
      charSprites.push(sprite);
      scene.add(sprite);
    };

    // corridor field: scattered along the flight path, center lane kept clear
    const corridorChars = [
      "学", "语", "文", "旅", "梦", "友", "茶", "书", "你", "好",
      "中", "心", "海", "山", "风", "月", "桥", "城", "光", "知",
      "乐", "和", "明", "远", "春", "夏", "秋", "冬",
    ];
    corridorChars.forEach((ch, i) => {
      const t = i / (corridorChars.length - 1);
      const z = 8 - t * 28 + Math.sin(i * 78.233) * 1.5;
      // first few characters (nearest the hero camera) float across the
      // center of the screen; the rest keep the flight lane clear
      const heroZone = i < 8;
      const side = i % 2 === 0 ? 1 : -1;
      const x = heroZone
        ? Math.sin(i * 15) * 2.4 - 2
        : side * (1.8 + Math.abs(Math.sin(i * 15)) * 5);
      const y = heroZone
        ? -0.4 + Math.abs(Math.cos(i * 37.719)) * 1.8
        : -1.7 + Math.abs(Math.cos(i * 37.719)) * 5;
      addChar(
        ch,
        new THREE.Vector3(x, y, z),
        0.6 + (i % 5) * 0.22,
        tints[i % tints.length],
        0.06,
        0.46,
        i 
      );
    });

    // destination cluster: large, brighter characters where the journey ends —
    // visible behind the final CTA / bottom of the site
    const clusterChars = ["学", "梦", "友", "光", "知", "乐", "远", "和", "明", "旅"];
    clusterChars.forEach((ch, i) => {
      const angle = (i / clusterChars.length) * Math.PI * 2;
      const radius = 2.4 + (i % 2) * 1.9;
      const pos = new THREE.Vector3(
        end.x + Math.cos(angle) * radius,
        end.y - 0.6 + ((i * 4) % 5) * 0.9,
        end.z + Math.sin(angle) * radius * 0.1
      );
      addChar(
        ch,
        pos,
        0.85 + (i % 4) * 0.1,
        tints[i % tints.length],
        0.08,
        0.2,
        i + 31
      );
    });

    // ---------- ambient dust ----------
    const dustCount = 420;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 26;
      dustPositions[i * 3 + 1] = Math.random() * 9 - 3;
      dustPositions[i * 3 + 2] = Math.random() * 28 - 20;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(dustPositions, 3)
    );
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0x64748b,
        size: 0.045,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      })
    );
    scene.add(dust);

    // ---------- camera path ----------
    const camPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.4, 1.7, 10.2),
      new THREE.Vector3(-1.6, 1.9, 4.6),
      new THREE.Vector3(0.6, 2.5, -2.4),
      new THREE.Vector3(3.0, 2.1, -8.2),
      new THREE.Vector3(4.0, 1.6, -10.6),
    ]);
    const lookPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.5, 0.1, 2.5),
      new THREE.Vector3(0.4, 1.0, -2.5),
      new THREE.Vector3(2.6, 1.2, -8),
      new THREE.Vector3(end.x, end.y + 0.4, end.z),
      new THREE.Vector3(end.x, end.y + 0.6, end.z),
    ]);

    // ---------- state ----------
    let progress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothedX = 0;
    let smoothedY = 0;
    let rafId = 0;
    let running = true;
    const clock = new THREE.Clock();
    const camPos = new THREE.Vector3();
    const lookAt = new THREE.Vector3();

    const targetProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      // pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      // pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const render = () => {
      const t = clock.getElapsedTime();

      progress += (targetProgress() - progress) * 0.06;
      smoothedX += (pointerX - smoothedX) * 0.04;
      smoothedY += (pointerY - smoothedY) * 0.04;
      const p = progress;

      // camera flight
      camPath.getPoint(p, camPos);
      lookPath.getPoint(p, lookAt);
      camera.position.set(
        camPos.x + smoothedX * 0.45,
        camPos.y - smoothedY * 0.3 + Math.sin(t * 0.5) * 0.05,
        camPos.z
      );
      camera.lookAt(lookAt);
      camera.rotation.z += Math.sin(t * 0.23) * 0.004;

      // origin pin pulses
      // (startPin.userData.ring as THREE.Mesh).scale.setScalar(
      //   1 + Math.sin(t * 2) * 0.12
      // );

      // characters drift sideways/up and dissolve in waves;
      // they glow a little brighter as the journey deepens
      const charBoost = 1 + smoothstep(p, 0.5, 1) * 0.35;
      charSprites.forEach((s) => {
        const { phase, speed, baseY, baseX, baseOpacity, amp } = s.userData;
        s.position.y = baseY + Math.sin(t * speed + phase) * 0.5;
        s.position.x = baseX + Math.sin(t * speed * 0.6 + phase * 2) * 0.35;
        const wave = (Math.sin(t * speed * 1.4 + phase) + 1) / 2;
        (s.material as THREE.SpriteMaterial).opacity =
          (baseOpacity + wave * amp) * charBoost;
      });

      // light evolves with the journey
      keyLight.intensity = 0.7 + p * 0.5;

      dust.rotation.y = t * 0.009;

      renderer.render(scene, camera);
      if (running && !reducedMotion) rafId = requestAnimationFrame(render);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (reducedMotion) render();
    };

    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!reducedMotion) {
        running = true;
        rafId = requestAnimationFrame(render);
      }
    };

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      // static mid-journey frame, no animation loop
      progress = 0.3;
      render();
    } else {
      window.addEventListener("pointermove", onPointerMove);
      rafId = requestAnimationFrame(render);
    }

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const m = obj.material;
          (Array.isArray(m) ? m : [m]).forEach((mat) => mat.dispose());
        }
        if (obj instanceof THREE.Sprite) {
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
      glowTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0" aria-hidden>
      {/* cinematic vignette over the 3D scene */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(15,23,42,0.55)_100%)]" />
    </div>
  );
}
