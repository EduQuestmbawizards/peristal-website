import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RotateCw, Layers } from 'lucide-react';

const POD_LAYERS = [
  {
    id: 'top_shell',
    num: 1,
    shortName: 'Top Shell',
    name: 'Top Shell (40 mm × 9 mm Envelope)',
    material: 'Medical-grade Polycarbonate + Soft Silicone Skirt',
    dimensions: '40.0 mm Ø × 2.4 mm dome (~$1.40)',
    signalRole: 'Rigid one-part enclosure & perimeter acoustic seal',
    desc: 'Beveled sealed disposable housing protecting internal electronics for single-patient postoperative use.',
    yAssembled: 0.30,
    yExploded: 1.25,
  },
  {
    id: 'pcb',
    num: 2,
    shortName: 'Electronics Board',
    name: 'Electronics Board (Filter + BLE SoC)',
    material: '4-Layer FR4 PCB + QFN BLE SoC + 2.4 GHz Antenna',
    dimensions: '35.0 mm Ø × 1.0 mm (~$4.20)',
    signalRole: 'Analog front-end (+20 dB), 12-bit 8 kHz ADC, 200–1000 Hz DSP & BLE TX',
    desc: 'Houses the analog pre-amp, 12-bit ADC, 24-hour flash ring buffer, and Bluetooth Low Energy radio.',
    yAssembled: 0.14,
    yExploded: 0.62,
  },
  {
    id: 'battery',
    num: 3,
    shortName: 'Coin Cell',
    name: 'Disposable Coin Cell (CR2032-class)',
    material: '3V Lithium Primary Coin Cell + Retaining Clip',
    dimensions: '20.0 mm Ø × 3.2 mm (~5 days, ~$1.10)',
    signalRole: 'Powers 20% duty cycle (2 min listen / 8 min sleep)',
    desc: 'Single-use disposable CR2032-class cell (~5-day postoperative monitoring window) — zero ward recharging or charging trays.',
    yAssembled: 0.0,
    yExploded: 0.0,
  },
  {
    id: 'piezo',
    num: 4,
    shortName: 'Piezo Disc',
    name: 'Piezo Contact Acoustic Sensor',
    material: 'Brass diaphragm + PZT Piezoceramic disc + coupling membrane',
    dimensions: '27.0 mm Ø × 0.6 mm (~$2.00)',
    signalRole: 'The listening element — transduces abdominal-wall vibrations',
    desc: 'Passive piezoelectric transducer capturing simulated 200–1000 Hz peristaltic acoustic bursts without emitting energy.',
    yAssembled: -0.12,
    yExploded: -0.62,
  },
  {
    id: 'adhesive',
    num: 5,
    shortName: 'Adhesive Ring',
    name: 'Hydrogel Adhesive Ring',
    material: 'Biocompatible skin-safe hydrogel + release peel-tab',
    dimensions: '38.0 mm OD / 26.0 mm ID × 1.0 mm (~$2.30)',
    signalRole: 'Holds pod to skin & maintains shear-stable coupling (≥60%)',
    desc: 'Hollow annular adhesive ring securing the pod beside the surgical dressing without blocking the center acoustic window.',
    yAssembled: -0.23,
    yExploded: -1.20,
  },
];

const VIEW_MODES = [
  { id: 'device', label: 'Assembled' },
  { id: 'exploded', label: 'Exploded' },
  { id: 'transparent', label: 'Transparent' },
  { id: 'cross_section', label: 'Cross-Section' },
  { id: 'patient', label: 'On Patient' },
];

export function Pod3DViewer() {
  const mountRef = useRef(null);
  const [viewMode, setViewMode] = useState('exploded');
  const [selectedLayerId, setSelectedLayerId] = useState('piezo');

  const viewModeRef = useRef(viewMode);
  const selectedLayerRef = useRef(selectedLayerId);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    selectedLayerRef.current = selectedLayerId;
  }, [selectedLayerId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 310;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 2.3, 6.0);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.localClippingEnabled = true;
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 3.5;
    controls.maxDistance = 10;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.9;

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.55));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const cyanGlow = new THREE.PointLight(0x2dd4bf, 2.4, 14);
    cyanGlow.position.set(-1.5, 0.8, 3.2);
    scene.add(cyanGlow);

    const backRim = new THREE.DirectionalLight(0x38bdf8, 0.85);
    backRim.position.set(-4, 2, -5);
    scene.add(backRim);

    const podGroup = new THREE.Group();
    scene.add(podGroup);

    const layerMeshes = {};
    const clickableMeshes = [];
    const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);

    const registerLayer = (id, group, materials, fullGeo, cutGeo) => {
      const meta = POD_LAYERS.find((l) => l.id === id);
      group.traverse((child) => {
        if (child.isMesh) {
          child.userData.layerId = id;
          clickableMeshes.push(child);
        }
      });
      layerMeshes[id] = { group, meta, materials, fullGeo, cutGeo };
      podGroup.add(group);
    };

    // 1. Top Shell (with integrated status LED & teal ring)
    const shellGroup = new THREE.Group();
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x263548,
      roughness: 0.25,
      metalness: 0.45,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.75,
      roughness: 0.15,
      transparent: true,
    });
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 0.9,
      roughness: 0.15,
      transparent: true,
    });
    const shellFullGeo = new THREE.CylinderGeometry(1.38, 1.56, 0.26, 56);
    const shellCutGeo = new THREE.CylinderGeometry(1.38, 1.56, 0.26, 48, 1, false, 0, Math.PI * 1.5);
    const topCap = new THREE.Mesh(shellFullGeo, shellMat);
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.04, 16, 56), ringMat);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 0.13;
    const ledCap = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.07, 24), ledMat);
    ledCap.position.y = 0.16;
    shellGroup.add(topCap, topRing, ledCap);
    registerLayer('top_shell', shellGroup, [shellMat, ringMat, ledMat], { mesh: topCap, geo: shellFullGeo }, { mesh: topCap, geo: shellCutGeo });

    // 2. Electronics Board (Filter + BLE)
    const pcbGroup = new THREE.Group();
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.28,
      metalness: 0.35,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const chipMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.35,
      metalness: 0.45,
      transparent: true,
    });
    const pcbFullGeo = new THREE.CylinderGeometry(1.26, 1.26, 0.08, 56);
    const pcbCutGeo = new THREE.CylinderGeometry(1.26, 1.26, 0.08, 48, 1, false, 0, Math.PI * 1.5);
    const pcbDisc = new THREE.Mesh(pcbFullGeo, pcbMat);
    const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.36), chipMat);
    mcu.position.set(0.28, 0.07, 0.1);
    const afe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.18), chipMat);
    afe.position.set(-0.35, 0.065, -0.15);
    const ble = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.12), chipMat);
    ble.position.set(-0.2, 0.06, 0.38);
    pcbGroup.add(pcbDisc, mcu, afe, ble);
    registerLayer('pcb', pcbGroup, [pcbMat, chipMat], { mesh: pcbDisc, geo: pcbFullGeo }, { mesh: pcbDisc, geo: pcbCutGeo });

    // 3. Disposable Coin Cell + Gold Retaining Clip
    const cellGroup = new THREE.Group();
    const cellMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.18,
      metalness: 0.9,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const clipMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.25,
      metalness: 0.85,
      transparent: true,
    });
    const cellFullGeo = new THREE.CylinderGeometry(0.84, 0.84, 0.17, 56);
    const cellCutGeo = new THREE.CylinderGeometry(0.84, 0.84, 0.17, 48, 1, false, 0, Math.PI * 1.5);
    const cellDisc = new THREE.Mesh(cellFullGeo, cellMat);
    const clipBar = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.04, 0.22), clipMat);
    clipBar.position.y = 0.105;
    cellGroup.add(cellDisc, clipBar);
    registerLayer('battery', cellGroup, [cellMat, clipMat], { mesh: cellDisc, geo: cellFullGeo }, { mesh: cellDisc, geo: cellCutGeo });

    // 4. Piezo Disc
    const piezoGroup = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.2,
      metalness: 0.85,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe2e8f0,
      emissiveIntensity: 0.25,
      roughness: 0.25,
      transparent: true,
    });
    const brassFullGeo = new THREE.CylinderGeometry(0.96, 0.96, 0.055, 56);
    const brassCutGeo = new THREE.CylinderGeometry(0.96, 0.96, 0.055, 48, 1, false, 0, Math.PI * 1.5);
    const brassDisc = new THREE.Mesh(brassFullGeo, brassMat);
    const ceramicDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.07, 56), ceramicMat);
    ceramicDisc.position.y = 0.01;
    piezoGroup.add(brassDisc, ceramicDisc);
    registerLayer('piezo', piezoGroup, [brassMat, ceramicMat], { mesh: brassDisc, geo: brassFullGeo }, { mesh: brassDisc, geo: brassCutGeo });

    // 5. Hydrogel Adhesive Ring
    const hydrogelGroup = new THREE.Group();
    const hydrogelMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      metalness: 0.15,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const hydroTorus = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.21, 20, 56), hydrogelMat);
    hydroTorus.rotation.x = Math.PI / 2;
    hydroTorus.scale.z = 0.35;
    hydrogelGroup.add(hydroTorus);
    registerLayer('adhesive', hydrogelGroup, [hydrogelMat]);

    // Raycasting Click
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    const domElem = renderer.domElement;

    const onPointerDown = (e) => {
      downX = e.clientX;
      downY = e.clientY;
      domElem.style.cursor = 'grabbing';
      controls.autoRotate = false;
    };

    const onPointerUp = (e) => {
      domElem.style.cursor = 'grab';
      const movedDist = Math.abs(e.clientX - downX) + Math.abs(e.clientY - downY);
      if (movedDist < 6) {
        const rect = domElem.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.layerId) {
          setSelectedLayerId(hits[0].object.userData.layerId);
        }
      }
    };

    domElem.addEventListener('pointerdown', onPointerDown);
    domElem.addEventListener('pointerup', onPointerUp);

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

    let lastCrossSection = false;
    let animId = null;
    let isVisible = true;

    const animate = () => {
      if (!isVisible) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(animate);
      controls.update();

      const mode = viewModeRef.current;
      const selected = selectedLayerRef.current;
      const isExploded = mode === 'exploded';
      const isTransparent = mode === 'transparent';
      const isCrossSection = mode === 'cross_section';

      if (isCrossSection !== lastCrossSection) {
        Object.values(layerMeshes).forEach((item) => {
          if (item.fullGeo && item.cutGeo) {
            item.fullGeo.mesh.geometry = isCrossSection ? item.cutGeo.geo : item.fullGeo.geo;
          }
        });
        lastCrossSection = isCrossSection;
      }

      Object.entries(layerMeshes).forEach(([id, item]) => {
        const targetY = isExploded ? item.meta.yExploded : item.meta.yAssembled;
        item.group.position.y += (targetY - item.group.position.y) * 0.12;

        const isSelected = selected === id;
        const shellTransparent = isTransparent && id === 'top_shell';
        const baseOpacity = shellTransparent ? 0.25 : id === 'adhesive' ? 0.85 : 1;

        item.materials.forEach((mat) => {
          mat.opacity += (baseOpacity - mat.opacity) * 0.15;
          mat.clippingPlanes = isCrossSection && !item.cutGeo ? [clipPlane] : [];
          if (mat.emissive && id !== 'top_shell' && id !== 'adhesive') {
            mat.emissive.setHex(isSelected ? 0x147d83 : 0x000000);
            mat.emissiveIntensity = isSelected ? 0.4 : 0;
          }
        });
      });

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
    animate();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      domElem.removeEventListener('pointerdown', onPointerDown);
      domElem.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      if (container.contains(domElem)) {
        container.removeChild(domElem);
      }
      renderer.dispose();
    };
  }, []);

  const activeLayer =
    POD_LAYERS.find((l) => l.id === selectedLayerId) || POD_LAYERS[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#102D46]/15 bg-white shadow-md">
      {/* Header + 5 Mode Buttons */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#102D46]/10 bg-white px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#2EC4B6]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F2942]">
              Interactive 3D Pod Explorer (40 mm × 9 mm Proposed)
            </h3>
          </div>
          <p className="text-[11px] text-[#0F7B78] font-medium">
            5-layer single-use disposable pod concept (sealed CR2032-class primary cell)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#102D46]/12 bg-[#F3F8F9] p-1 text-[11px] font-semibold w-full sm:w-auto justify-center sm:justify-start">
          {VIEW_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setViewMode(m.id)}
              className={`rounded-md px-2.5 py-1.5 sm:py-1 transition-colors ${
                viewMode === m.id
                  ? 'bg-[#0F2942] text-white shadow-2xs'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Viewport: 3D WebGL Canvas or On-Patient 3D Bed Visual */}
      <div className="relative z-10 h-[240px] sm:h-[300px] lg:h-[320px] w-full bg-[#090d16]">
        <div
          ref={mountRef}
          className={`h-full w-full ${viewMode === 'patient' ? 'hidden' : 'block'}`}
        />
        {viewMode === 'patient' ? (
          <div className="relative h-full w-full flex items-center justify-center bg-[#090d16] p-3">
            <img
              src="/assets/pod/on-patient-bed.png"
              alt="Peristal Pod On-Patient Abdominal Placement"
              className="max-h-full max-w-full object-contain rounded-lg"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-teal-300 border border-teal-500/30">
              On-Patient RLQ Placement
            </span>
          </div>
        ) : (
          <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-medium text-teal-300 border border-teal-500/30">
            <RotateCw className="h-3 w-3 text-[#2EC4B6]" />
            Drag to rotate • Scroll to zoom • Click layer
          </div>
        )}
      </div>

      {/* 5-Layer Pills + Spec Inspector */}
      <div className="relative z-10 border-t border-[#102D46]/10 bg-white px-4 py-3 space-y-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <Layers className="h-3.5 w-3.5 text-[#0F7B78]" />
          <span>5-Layer Conceptual Architecture</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {POD_LAYERS.map((layer) => {
            const isSelected = selectedLayerId === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedLayerId(layer.id)}
                className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                  isSelected
                    ? 'border-[#0F7B78] bg-[#0F7B78] text-white font-semibold'
                    : 'border-[#102D46]/12 bg-[#F3F8F9] text-[#0F2942] hover:border-[#0F7B78]/50'
                }`}
              >
                {layer.num}. {layer.shortName}
              </button>
            );
          })}
        </div>

        {/* Selected Layer Spec Card */}
        <div className="rounded-xl border border-[#102D46]/10 bg-[#F3F8F9] p-3 text-xs space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[#0F2942]">{activeLayer.name}</span>
            <span className="font-mono text-[10px] rounded bg-white px-2 py-0.5 border border-[#102D46]/10 text-[#0F7B78]">
              {activeLayer.dimensions}
            </span>
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2 text-[11px]">
            <div className="rounded bg-white px-2.5 py-1.5 border border-[#102D46]/8">
              <span className="font-semibold text-slate-500">Material: </span>
              <span className="text-[#0F2942]">{activeLayer.material}</span>
            </div>
            <div className="rounded bg-white px-2.5 py-1.5 border border-[#102D46]/8">
              <span className="font-semibold text-slate-500">Signal Role: </span>
              <span className="text-[#0F7B78] font-medium">{activeLayer.signalRole}</span>
            </div>
          </div>
          <p className="text-[11px] text-slate-600 leading-relaxed">
            {activeLayer.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
