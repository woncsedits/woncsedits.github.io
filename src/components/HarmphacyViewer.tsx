import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  RotateCcw,
  Pause,
  Play,
  Grid3x3,
  Sun,
  Moon,
  AlertTriangle,
  Box,
  Eye,
} from 'lucide-react';

interface HarmphacyViewerProps {
  glbUrl: string;
  mode?: 'room' | 'character';
  expectedBytes?: number;
}

type LightingMode = 'studio' | 'cyber';

export function HarmphacyViewer({
  glbUrl,
  mode = 'room',
  expectedBytes = 91585272,
}: HarmphacyViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileName = glbUrl.split('/').pop() ?? 'model.glb';
  const defaultTotalMB = (expectedBytes / (1024 * 1024)).toFixed(1);

  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [loadedMB, setLoadedMB] = useState<string>('0.0');
  const [totalMB, setTotalMB] = useState<string>(defaultTotalMB);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [wireframe, setWireframe] = useState<boolean>(false);
  const [lightingMode, setLightingMode] = useState<LightingMode>('studio');
  const [sceneStats, setSceneStats] = useState<{
    meshes: number;
    triangles: number;
  } | null>(null);

  // Refs for imperative Three.js state updates without recreating scene
  const autoRotateRef = useRef(autoRotate);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(6, 4, 6));
  const interiorCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.5, 1.5));
  const interiorTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 0));
  const modelRootRef = useRef<THREE.Group | null>(null);
  const lightsRef = useRef<{
    key: THREE.DirectionalLight;
    fill: THREE.DirectionalLight;
    rim: THREE.DirectionalLight;
    ambient: THREE.AmbientLight;
    renderer: THREE.WebGLRenderer;
  } | null>(null);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const root = modelRootRef.current;
    if (!root) return;
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          if ('wireframe' in mat) {
            (mat as THREE.MeshStandardMaterial).wireframe = wireframe;
          }
        });
      }
    });
  }, [wireframe]);

  useEffect(() => {
    const lights = lightsRef.current;
    if (!lights) return;
    const isChar = mode === 'character';
    if (lightingMode === 'studio') {
      lights.ambient.intensity = isChar ? 0.32 : 0.55;
      lights.key.color.set('#ffffff');
      lights.key.intensity = isChar ? 1.35 : 2.0;
      lights.fill.color.set('#bae6fd');
      lights.fill.intensity = isChar ? 0.65 : 0.9;
      lights.rim.color.set('#c4b5fd');
      lights.rim.intensity = isChar ? 0.75 : 0.85;
      lights.renderer.toneMappingExposure = isChar ? 0.92 : 1.1;
    } else {
      lights.ambient.intensity = isChar ? 0.25 : 0.35;
      lights.key.color.set('#22d3ee');
      lights.key.intensity = isChar ? 1.55 : 2.2;
      lights.fill.color.set('#7c5cff');
      lights.fill.intensity = isChar ? 1.1 : 1.5;
      lights.rim.color.set('#e879f9');
      lights.rim.intensity = isChar ? 1.0 : 1.25;
      lights.renderer.toneMappingExposure = isChar ? 1.02 : 1.22;
    }
  }, [lightingMode, mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    setIsLoading(true);
    setErrorMsg(null);
    setSceneStats(null);
    setLoadProgress(0);
    setLoadedMB('0.0');
    setTotalMB(defaultTotalMB);
    setWireframe(false);

    let disposed = false;
    let animationFrameId = 0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setErrorMsg(
        'Tarayıcı WebGL bağlamı başlatılamadı. Donanım hızlandırmayı etkinleştirip tekrar deneyin.'
      );
      setIsLoading(false);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = mode === 'character' ? 0.92 : 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0c0f15');

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = mode === 'character' ? 0.45 : 0.75;

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.05,
      2000
    );
    camera.position.set(6, 4, 6);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.85;
    controlsRef.current = controls;

    // Lights
    const isCharInit = mode === 'character';
    const ambient = new THREE.AmbientLight('#ffffff', isCharInit ? 0.32 : 0.55);
    const key = new THREE.DirectionalLight('#ffffff', isCharInit ? 1.35 : 2.0);
    key.position.set(10, 14, 10);
    key.castShadow = true;

    const fill = new THREE.DirectionalLight('#bae6fd', isCharInit ? 0.65 : 0.9);
    fill.position.set(-10, 6, 8);

    const rim = new THREE.DirectionalLight('#c4b5fd', isCharInit ? 0.75 : 0.85);
    rim.position.set(0, 8, -12);

    scene.add(ambient, key, fill, rim);
    lightsRef.current = { key, fill, rim, ambient, renderer };

    // Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        }
      }
    });
    resizeObserver.observe(container);

    // Load GLB
    const loader = new GLTFLoader();
    let loadedModel: THREE.Group | null = null;
    let gridHelper: THREE.GridHelper | null = null;

    loader.load(
      glbUrl,
      (gltf) => {
        if (disposed) return;
        loadedModel = gltf.scene;
        modelRootRef.current = loadedModel;

        // Compute bounds and center cleanly
        const box = new THREE.Box3().setFromObject(loadedModel);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        loadedModel.position.sub(center);
        loadedModel.updateMatrixWorld(true);

        let meshCount = 0;
        let triCount = 0;
        const propBox = new THREE.Box3();
        let hasInteriorProp = false;

        loadedModel.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            meshCount += 1;
            child.castShadow = true;
            child.receiveShadow = true;
            const geom = child.geometry;
            if (geom) {
              if (geom.index) {
                triCount += Math.round(geom.index.count / 3);
              } else if (geom.attributes.position) {
                triCount += Math.round(geom.attributes.position.count / 3);
              }
            }
            const lname = child.name.toLowerCase();
            if (
              lname.includes('desk') ||
              lname.includes('shelf') ||
              lname.includes('bottle') ||
              lname.includes('pandora') ||
              lname.includes('termometer')
            ) {
              propBox.expandByObject(child);
              hasInteriorProp = true;
            }
          }
        });

        setSceneStats({ meshes: meshCount, triangles: triCount });

        const maxDim = Math.max(size.x, size.y, size.z, 1);
        let camPos: THREE.Vector3;
        if (mode === 'character') {
          const fovRad = THREE.MathUtils.degToRad(camera.fov);
          const fitH = (size.y * 0.5) / Math.tan(fovRad * 0.5);
          const fitW = (size.x * 0.5) / (Math.tan(fovRad * 0.5) * Math.max(camera.aspect, 0.5));
          const dist = Math.max(fitH, fitW) * 1.42;
          camPos = new THREE.Vector3(dist * 0.22, dist * 0.08, dist);
        } else {
          camPos = new THREE.Vector3(maxDim * 1.15, maxDim * 0.7, maxDim * 1.25);
        }
        defaultCamPosRef.current.copy(camPos);

        if (mode === 'room') {
          if (hasInteriorProp) {
            const propCenter = new THREE.Vector3();
            const propSize = new THREE.Vector3();
            propBox.getCenter(propCenter);
            propBox.getSize(propSize);
            interiorTargetRef.current.copy(propCenter);
            interiorCamPosRef.current.set(
              propCenter.x + Math.max(size.x * 0.16, propSize.x * 0.38),
              propCenter.y + Math.max(size.y * 0.12, 0.4),
              propCenter.z + Math.max(size.z * 0.18, propSize.z * 0.42)
            );
          } else {
            interiorTargetRef.current.set(0, -size.y * 0.08, 0);
            interiorCamPosRef.current.set(size.x * 0.18, size.y * 0.08, size.z * 0.22);
          }

          // Soft interior fill light for indoor room inspection
          const interiorLight = new THREE.PointLight('#f8fafc', 1.8, maxDim * 2.5, 1.2);
          interiorLight.position.set(0, size.y * 0.22, 0);
          scene.add(interiorLight);
        }

        camera.near = Math.max(0.01, maxDim * 0.002);
        camera.far = Math.max(1500, maxDim * 35);
        camera.position.copy(camPos);
        camera.updateProjectionMatrix();

        controls.target.set(0, 0, 0);
        controls.minDistance = maxDim * (mode === 'character' ? 0.12 : 0.03);
        controls.maxDistance = maxDim * 6;
        controls.update();

        // Ground reference grid right underneath bounding box
        const gridSize = Math.max(10, Math.ceil(maxDim * 2.2));
        gridHelper = new THREE.GridHelper(gridSize, 28, '#22d3ee', '#1e2533');
        gridHelper.position.y = -size.y / 2 - 0.02;
        if (Array.isArray(gridHelper.material)) {
          gridHelper.material.forEach((m) => {
            m.opacity = 0.28;
            m.transparent = true;
          });
        } else {
          gridHelper.material.opacity = 0.28;
          gridHelper.material.transparent = true;
        }
        scene.add(gridHelper);
        scene.add(loadedModel);

        setIsLoading(false);
      },
      (progress) => {
        if (disposed) return;
        const mbLoaded = (progress.loaded / (1024 * 1024)).toFixed(1);
        setLoadedMB(mbLoaded);
        if (progress.lengthComputable && progress.total > 0) {
          const pct = Math.min(
            100,
            Math.round((progress.loaded / progress.total) * 100)
          );
          setLoadProgress(pct);
          setTotalMB((progress.total / (1024 * 1024)).toFixed(1));
        } else {
          const approxPct = Math.min(
            98,
            Math.round((progress.loaded / expectedBytes) * 100)
          );
          setLoadProgress(approxPct);
        }
      },
      () => {
        if (disposed) return;
        setErrorMsg(
          `${fileName} dosyası yüklenirken bir hata oluştu. Dosya yolunu kontrol edin.`
        );
        setIsLoading(false);
      }
    );

    const animate = () => {
      if (disposed) return;
      animationFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();

      if (loadedModel) {
        loadedModel.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry?.dispose();
            const mats = Array.isArray(obj.material)
              ? obj.material
              : [obj.material];
            mats.forEach((mat) => {
              if (!mat) return;
              Object.values(mat).forEach((val) => {
                if (val && typeof val === 'object' && 'isTexture' in val) {
                  (val as THREE.Texture).dispose();
                }
              });
              mat.dispose();
            });
          }
        });
      }

      if (gridHelper) {
        gridHelper.geometry.dispose();
      }

      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      modelRootRef.current = null;
      lightsRef.current = null;
    };
  }, [glbUrl, mode, expectedBytes, defaultTotalMB, fileName]);

  const handleResetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.copy(defaultCamPosRef.current);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  const handleInteriorCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    setAutoRotate(false);
    cameraRef.current.position.copy(interiorCamPosRef.current);
    controlsRef.current.target.copy(interiorTargetRef.current);
    controlsRef.current.update();
  };

  return (
    <div className="relative flex h-[380px] w-full flex-col overflow-hidden rounded-xl border border-[#242c3c] bg-[#0c0f15] sm:h-[480px]">
      {/* WebGL Canvas Mount */}
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Top HUD Badges */}
      <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap items-center gap-2">
        <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-lg border border-[#22d3ee]/40 bg-[#0b0d10]/85 px-2.5 py-1 text-[11px] font-medium text-[#22d3ee] backdrop-blur">
          <Box className="h-3.5 w-3.5" />
          THREE.JS WEBGL VIEWPORT
        </span>
        {sceneStats && (
          <span className="font-mono-tech rounded-lg border border-[#242c3c] bg-[#0b0d10]/85 px-2.5 py-1 text-[11px] text-slate-300 backdrop-blur">
            {sceneStats.meshes} Mesh • {(sceneStats.triangles / 1000).toFixed(1)}K Tri
          </span>
        )}
      </div>

      {/* Bottom Interactive Controls Bar */}
      {!isLoading && !errorMsg && (
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-tech hidden rounded-lg border border-[#242c3c] bg-[#0b0d10]/80 px-2.5 py-1.5 text-[11px] text-slate-400 backdrop-blur sm:block">
            Sol Tık: Döndür • Sağ Tık: Kaydır • Tekerlek: Yakınlaştır
          </p>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#242c3c] bg-[#0b0d10]/88 p-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setAutoRotate((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                autoRotate
                  ? 'bg-[#7c5cff]/25 text-white border border-[#7c5cff]/50'
                  : 'text-slate-300 hover:bg-[#141820]'
              }`}
              title="Otomatik Döndürme"
            >
              {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>Döndür</span>
            </button>

            <button
              type="button"
              onClick={() => setWireframe((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
                wireframe
                  ? 'bg-[#22d3ee]/20 text-[#22d3ee] border border-[#22d3ee]/50'
                  : 'text-slate-300 hover:bg-[#141820]'
              }`}
              title="Wireframe Görünüm"
            >
              <Grid3x3 className="h-3.5 w-3.5" />
              <span>Wireframe</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setLightingMode((prev) => (prev === 'studio' ? 'cyber' : 'studio'))
              }
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-[#141820] hover:text-white"
              title="Işık Modu Değiştir"
            >
              {lightingMode === 'studio' ? (
                <Sun className="h-3.5 w-3.5 text-amber-300" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#7c5cff]" />
              )}
              <span>{lightingMode === 'studio' ? 'Stüdyo' : 'Atmosfer'}</span>
            </button>

            {mode === 'room' && (
              <button
                type="button"
                onClick={handleInteriorCamera}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-[#141820] hover:text-[#22d3ee]"
                title="Sahne İçine Odaklan"
              >
                <Eye className="h-3.5 w-3.5 text-[#22d3ee]" />
                <span>İç Mekan</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleResetCamera}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-[#141820] hover:text-[#22d3ee]"
              title="Genel Dış Görünüme Dön"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Sıfırla</span>
            </button>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c0f15]/95 p-6 text-center backdrop-blur-sm">
          <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22d3ee]/40 bg-[#141820]">
            <Box className="h-6 w-6 animate-pulse text-[#22d3ee]" />
          </div>
          <p className="font-display text-base font-semibold text-white">
            {mode === 'character' ? '3D Karakter Yükleniyor' : '3D Sahne Yükleniyor'} ({fileName})
          </p>
          <p className="font-mono-tech mt-1 text-xs text-slate-400">
            {loadedMB} MB / {totalMB} MB • %{loadProgress}
          </p>
          <div className="mt-4 h-2 w-64 overflow-hidden rounded-full border border-[#242c3c] bg-[#141820]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7c5cff] to-[#22d3ee] transition-all duration-200"
              style={{ width: `${Math.max(4, loadProgress)}%` }}
            />
          </div>
          <p className="mt-3 text-xs text-slate-500">
            {mode === 'character'
              ? 'Mesh geometrisi ve PBR materyaller hazırlanıyor...'
              : 'Sahne meshleri ve yüksek çözünürlüklü PBR dokular hazırlanıyor...'}
          </p>
        </div>
      )}

      {/* Error State */}
      {errorMsg && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0c0f15] p-6 text-center">
          <AlertTriangle className="mb-3 h-8 w-8 text-amber-400" />
          <p className="max-w-md text-sm text-slate-300">{errorMsg}</p>
        </div>
      )}
    </div>
  );
}

export default HarmphacyViewer;
