import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCw } from 'lucide-react';

const LAYER_POSITIONS = {
  top_shell: { device: 0.34, exploded: 1.38, cross_section: 0.34, patient: 0.44 },
  led: { device: 0.50, exploded: 1.75, cross_section: 0.50, patient: 0.60 },
  pcb: { device: 0.18, exploded: 0.88, cross_section: 0.18, patient: 0.28 },
  battery: { device: 0.03, exploded: 0.38, cross_section: 0.03, patient: 0.13 },
  piezo: { device: -0.09, exploded: -0.12, cross_section: -0.09, patient: 0.01 },
  membrane: { device: -0.16, exploded: -0.55, cross_section: -0.16, patient: -0.06 },
  adhesive: { device: -0.23, exploded: -0.98, cross_section: -0.23, patient: -0.13 },
  skirt: { device: -0.28, exploded: -1.42, cross_section: -0.28, patient: -0.18 },
};

export function Pod3DThumbnail({
  title,
  subtitle,
  mode = 'device',
  badge = 'Interactive 3D',
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 200;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, mode === 'exploded' ? 2.4 : 2.1, mode === 'exploded' ? 6.6 : 5.1);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.localClippingEnabled = true;
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.0;

    // High-contrast studio + cyan lighting matching simulation
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.55));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const cyanGlow = new THREE.PointLight(0x2dd4bf, 2.3, 14);
    cyanGlow.position.set(-1.5, 0.8, 3.2);
    scene.add(cyanGlow);

    const backRim = new THREE.DirectionalLight(0x38bdf8, 0.8);
    backRim.position.set(-4, 2, -5);
    scene.add(backRim);

    const podGroup = new THREE.Group();
    scene.add(podGroup);

    const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
    const isCrossSection = mode === 'cross_section';
    const isPatient = mode === 'patient';
    const thetaLen = isCrossSection ? Math.PI * 1.5 : Math.PI * 2;

    const makeMat = (opts, usePlane = false) =>
      new THREE.MeshStandardMaterial({
        ...opts,
        side: THREE.DoubleSide,
        clippingPlanes: isCrossSection && usePlane ? [clipPlane] : [],
      });

    // 1. Top Shell
    const shellGroup = new THREE.Group();
    shellGroup.add(
      new THREE.Mesh(
        new THREE.CylinderGeometry(1.38, 1.56, 0.26, 48, 1, false, 0, thetaLen),
        makeMat({ color: 0x263548, roughness: 0.25, metalness: 0.45 })
      )
    );
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.04, 14, 48),
      makeMat({ color: 0x2dd4bf, emissive: 0x14b8a6, emissiveIntensity: 0.75 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.13;
    shellGroup.add(ring);
    shellGroup.position.y = LAYER_POSITIONS.top_shell[mode];
    podGroup.add(shellGroup);

    // 2. LED
    const led = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.17, 0.09, 24),
      makeMat({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.9 })
    );
    led.position.y = LAYER_POSITIONS.led[mode];
    podGroup.add(led);

    // 3. PCB
    const pcb = new THREE.Mesh(
      new THREE.CylinderGeometry(1.26, 1.26, 0.08, 48, 1, false, 0, thetaLen),
      makeMat({ color: 0x0f766e, roughness: 0.28, metalness: 0.35 })
    );
    pcb.position.y = LAYER_POSITIONS.pcb[mode];
    podGroup.add(pcb);

    // 4. Coin Cell + Retaining Clip
    const cellGroup = new THREE.Group();
    cellGroup.add(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.84, 0.84, 0.17, 48, 1, false, 0, thetaLen),
        makeMat({ color: 0x94a3b8, roughness: 0.18, metalness: 0.9 })
      )
    );
    const clip = new THREE.Mesh(
      new THREE.BoxGeometry(1.78, 0.04, 0.22),
      makeMat({ color: 0xd97706, roughness: 0.25, metalness: 0.85 })
    );
    clip.position.y = 0.105;
    cellGroup.add(clip);
    cellGroup.position.y = LAYER_POSITIONS.battery[mode];
    podGroup.add(cellGroup);

    // 5. Piezo
    const piezoGroup = new THREE.Group();
    piezoGroup.add(
      new THREE.Mesh(
        new THREE.CylinderGeometry(0.96, 0.96, 0.05, 48, 1, false, 0, thetaLen),
        makeMat({ color: 0xd97706, roughness: 0.2, metalness: 0.85 })
      )
    );
    const ceramic = new THREE.Mesh(
      new THREE.CylinderGeometry(0.64, 0.64, 0.065, 48),
      makeMat({ color: 0xffffff, emissive: 0xe2e8f0, emissiveIntensity: 0.25, roughness: 0.25 })
    );
    ceramic.position.y = 0.01;
    piezoGroup.add(ceramic);
    piezoGroup.position.y = LAYER_POSITIONS.piezo[mode];
    podGroup.add(piezoGroup);

    // 6. Membrane
    const membrane = new THREE.Mesh(
      new THREE.CylinderGeometry(1.16, 1.16, 0.05, 48, 1, false, 0, thetaLen),
      makeMat({ color: 0x94a3b8, roughness: 0.25, metalness: 0.4 })
    );
    membrane.position.y = LAYER_POSITIONS.membrane[mode];
    podGroup.add(membrane);

    // 7. Hydrogel Ring
    const hydro = new THREE.Mesh(
      new THREE.TorusGeometry(1.18, 0.21, 18, 48),
      makeMat({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.35,
        roughness: 0.15,
        transparent: true,
        opacity: 0.85,
      }, true)
    );
    hydro.rotation.x = Math.PI / 2;
    hydro.scale.z = 0.35;
    hydro.position.y = LAYER_POSITIONS.adhesive[mode];
    podGroup.add(hydro);

    // 8. Skirt
    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(1.56, 1.72, 0.14, 48, 1, false, 0, thetaLen),
      makeMat({ color: 0x334155, roughness: 0.3, metalness: 0.35 })
    );
    skirt.position.y = LAYER_POSITIONS.skirt[mode];
    podGroup.add(skirt);

    // Patient skin base for On-Patient mode
    if (isPatient) {
      const skin = new THREE.Mesh(
        new THREE.CylinderGeometry(2.6, 2.6, 0.32, 48),
        new THREE.MeshStandardMaterial({ color: 0xe2c6b0, roughness: 0.75 })
      );
      skin.position.y = -0.45;
      podGroup.add(skin);
    }

    const onDown = () => {
      controls.autoRotate = false;
      renderer.domElement.style.cursor = 'grabbing';
    };
    const onUp = () => {
      renderer.domElement.style.cursor = 'grab';
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointerup', onUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let animId = null;
    let isVisible = false;

    const animate = () => {
      if (!isVisible) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && animId === null) {
          animate();
        } else if (!isVisible && animId !== null) {
          cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);
    renderer.render(scene, camera);

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointerup', onUp);
      controls.dispose();
      if (container.contains(domElemRef(renderer))) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [mode]);

  function domElemRef(r) {
    return r.domElement;
  }

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[#102D46]/12 bg-white shadow-2xs transition-colors hover:border-[#147D83]/40">
      <div className="relative h-52 w-full bg-[#090d16]">
        <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#54B9B0] border border-[#54B9B0]/30">
          {badge}
        </span>
        <span className="pointer-events-none absolute bottom-2 right-2 z-10 inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-2 py-0.5 text-[10px] text-teal-300 border border-teal-500/30">
          <RotateCw className="h-2.5 w-2.5 text-[#54B9B0]" />
          Drag
        </span>
        <div ref={mountRef} className="relative z-10 h-full w-full" />
      </div>
      <div className="p-4 text-center">
        <h4 className="text-sm font-bold text-[#102D46]">{title}</h4>
        <p className="mt-1 text-xs text-slate-500 leading-relaxed">{subtitle}</p>
      </div>
    </div>
  );
}
