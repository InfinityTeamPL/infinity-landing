'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Węzeł torusowy z linii (jak w stylu E), z kolorami podawanymi z zewnątrz:
// w hero rysujemy go atramentem na pomarańczu, w sekcji silnika jasno na czerni.
// Przechyla się za kursorem i pauzuje poza ekranem. Przy ograniczonym ruchu
// i na telefonie (brak kursora, słabszy procesor) zostaje jedna nieruchoma klatka.
export default function Wezel({
  ograniczony,
  className,
  linie = 0xffffff,
  linieKrycie = 0.22,
  punkty = 0xf37e1c,
  punktyKrycie = 0.9,
}: {
  ograniczony: boolean;
  className?: string;
  linie?: number;
  linieKrycie?: number;
  punkty?: number;
  punktyKrycie?: number;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const nieruchomy = ograniczony || window.matchMedia('(max-width: 900px), (pointer: coarse)').matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.setAttribute('aria-hidden', 'true');
    el.appendChild(renderer.domElement);

    const scena = new THREE.Scene();
    const kamera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    kamera.position.set(0, 0, 9);

    const geo = new THREE.TorusKnotGeometry(1.6, 0.42, 220, 18, 2, 3);
    const krawedzie = new THREE.WireframeGeometry(geo);
    const siatka = new THREE.LineSegments(
      krawedzie,
      new THREE.LineBasicMaterial({ color: linie, transparent: true, opacity: linieKrycie }),
    );
    const kropki = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: punkty, size: 0.03, transparent: true, opacity: punktyKrycie }),
    );
    const bryla = new THREE.Group();
    bryla.add(siatka, kropki);
    scena.add(bryla);

    const rozmiar = () => {
      const { width, height } = el.getBoundingClientRect();
      renderer.setSize(width, height, false);
      kamera.aspect = width / Math.max(1, height);
      kamera.updateProjectionMatrix();
      renderer.render(scena, kamera);
    };
    if (nieruchomy) bryla.rotation.set(0.3, 0.4, 0.2);
    rozmiar();
    const ro = new ResizeObserver(rozmiar);
    ro.observe(el);

    const cel = { x: 0, y: 0 };
    const mysz = (e: PointerEvent) => {
      cel.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
      cel.y = (e.clientY / window.innerHeight - 0.5) * 0.6;
    };

    let widoczny = true;
    let klatka = 0;
    let ost = performance.now();
    const krok = (t: number) => {
      if (!widoczny) return;
      const dt = Math.min(0.05, (t - ost) / 1000);
      ost = t;
      bryla.rotation.z += dt * 0.12;
      bryla.rotation.x += (cel.y - bryla.rotation.x) * (1 - Math.exp(-dt * 3));
      bryla.rotation.y += (cel.x - bryla.rotation.y) * (1 - Math.exp(-dt * 3));
      renderer.render(scena, kamera);
      klatka = requestAnimationFrame(krok);
    };
    const io = new IntersectionObserver(([w]) => {
      widoczny = w.isIntersecting;
      if (widoczny && !nieruchomy) {
        ost = performance.now();
        cancelAnimationFrame(klatka);
        klatka = requestAnimationFrame(krok);
      }
    });
    io.observe(el);
    if (!nieruchomy) window.addEventListener('pointermove', mysz, { passive: true });

    return () => {
      cancelAnimationFrame(klatka);
      window.removeEventListener('pointermove', mysz);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      krawedzie.dispose();
      (siatka.material as THREE.Material).dispose();
      (kropki.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [ograniczony, linie, linieKrycie, punkty, punktyKrycie]);

  return <div ref={host} className={className} />;
}
