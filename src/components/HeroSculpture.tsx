import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import heroSculptureFallback from '../assets/images/hero_sculpture_fallback_1798552123615.jpg';
import { normalizePointerToNdc } from '../utils/portfolioLogic';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const shade = 112 + Math.floor(Math.sin(y * 1.9) * 18 + (Math.random() - 0.5) * 26);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.04,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export function HeroSculpture() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const mount = mountRef.current;
    if (!container || !mount) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let isSoftwareGl = true;
    let renderer: THREE.WebGLRenderer | null = null;
    let pmremGenerator: THREE.PMREMGenerator | null = null;
    let envTarget: THREE.WebGLRenderTarget | null = null;
    let frameId = 0;
    let disposed = false;
    let animationRunning = false;
    let isInView = false;

    try {
      isSoftwareGl = detectSoftwareWebGL();
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback(true);
      return;
    }

    const activeRenderer = renderer;
    activeRenderer.outputColorSpace = THREE.SRGBColorSpace;
    activeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    activeRenderer.toneMappingExposure = 1.12;
    activeRenderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    activeRenderer.shadowMap.enabled = false;
    activeRenderer.setClearColor(0x151719, 0);

    const canvas = activeRenderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.setAttribute('aria-hidden', 'true');
    mount.appendChild(canvas);

    const scene = new THREE.Scene();

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.25, 6.2);
    activeRenderer.setSize(width, height, false);

    // Studio procedural environment map for luminous chrome reflections
    const roomEnv = new RoomEnvironment();
    pmremGenerator = new THREE.PMREMGenerator(activeRenderer);
    envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Warm/cool studio lighting contrast
    const hemi = new THREE.HemisphereLight(0xeef2f7, 0x1a1c1f, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5eb, 2.4);
    keyLight.position.set(5.5, 6.2, 5.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc2cedc, 1.35);
    fillLight.position.set(-5.0, 2.0, 3.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf2f4f7, 2.2);
    rimLight.position.set(-2.5, -3.5, -5.0);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const topSoftbox = new THREE.RectAreaLight(0xffffff, 4.2, 6, 2.2);
      topSoftbox.position.set(0.5, 4.2, 2.5);
      topSoftbox.lookAt(0, 0, 0);
      scene.add(topSoftbox);

      const sideSoftbox = new THREE.RectAreaLight(0xd9e2ec, 2.8, 2.0, 5.0);
      sideSoftbox.position.set(-4.2, 0.5, 2.2);
      sideSoftbox.lookAt(0, 0, 0);
      scene.add(sideSoftbox);
    }

    // Procedural materials with intentional roughness & metalness contrast
    const brushedTex = createBrushedMetalTexture();
    brushedTex.anisotropy = Math.min(
      activeRenderer.capabilities.getMaxAnisotropy(),
      4
    );

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e5e8,
      metalness: 1.0,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.28,
    });

    const brushedTitaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x767d85,
      metalness: 0.92,
      roughness: 0.28,
      bumpMap: brushedTex,
      bumpScale: 0.01,
      anisotropy: 0.65,
      envMapIntensity: 1.05,
    });

    const graphiteTrimMat = new THREE.MeshStandardMaterial({
      color: 0x3b4046,
      metalness: 0.85,
      roughness: 0.42,
      envMapIntensity: 0.95,
    });

    const obsidianCoreMat = new THREE.MeshStandardMaterial({
      color: 0x1b1e21,
      metalness: 0.14,
      roughness: 0.78,
    });

    const contactTex = createContactShadowTexture();
    const contactMat = new THREE.MeshBasicMaterial({
      map: contactTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });

    // Composite 6-part sculptural assembly
    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    const primaryKnotGeo = new THREE.TorusKnotGeometry(
      0.92,
      0.22,
      isSoftwareGl ? 112 : 176,
      isSoftwareGl ? 24 : 40,
      2,
      3
    );
    const primaryKnot = new THREE.Mesh(primaryKnotGeo, chromeMat);
    primaryKnot.rotation.set(0.32, 0.45, 0.1);
    sculptureRoot.add(primaryKnot);

    const satinRingGeo = new THREE.TorusGeometry(1.52, 0.044, 24, 112);
    const satinRing = new THREE.Mesh(satinRingGeo, brushedTitaniumMat);
    satinRing.rotation.set(Math.PI * 0.38, 0.25, 0.18);
    sculptureRoot.add(satinRing);

    const outerCollarGeo = new THREE.TorusGeometry(1.86, 0.015, 16, 128);
    const outerCollar = new THREE.Mesh(outerCollarGeo, graphiteTrimMat);
    outerCollar.rotation.set(Math.PI * 0.62, -0.45, 0.22);
    sculptureRoot.add(outerCollar);

    // Double-tapered obsidian architectural spindle at center
    const corePoints = [
      new THREE.Vector2(0.0, -0.52),
      new THREE.Vector2(0.2, -0.18),
      new THREE.Vector2(0.29, 0.0),
      new THREE.Vector2(0.2, 0.18),
      new THREE.Vector2(0.0, 0.52),
    ];
    const innerCoreGeo = new THREE.LatheGeometry(corePoints, 6);
    const innerCore = new THREE.Mesh(innerCoreGeo, obsidianCoreMat);
    innerCore.rotation.set(0.22, 0.55, 0.14);
    sculptureRoot.add(innerCore);

    // Sleek spherical machined counterweights anchored on the outer collar
    const nodeGeo = new THREE.SphereGeometry(0.046, 24, 24);
    const nodeA = new THREE.Mesh(nodeGeo, chromeMat);
    nodeA.position.set(1.86, 0, 0);
    outerCollar.add(nodeA);

    const nodeB = new THREE.Mesh(nodeGeo, brushedTitaniumMat);
    nodeB.position.set(-1.86, 0, 0);
    outerCollar.add(nodeB);

    // Grounded contact shadow disc beneath floating sculpture
    const shadowGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const shadowDisc = new THREE.Mesh(shadowGeo, contactMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.set(0, -1.95, 0);
    scene.add(shadowDisc);

    // Pre-allocated state outside render loop (zero GC)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    let lastTime = performance.now();
    let elapsed = 0;

    if (!isSoftwareGl) {
      activeRenderer.compile(scene, camera);
    }

    const renderFrame = () => {
      if (disposed) return;
      activeRenderer.render(scene, camera);
    };

    const handleResize = () => {
      if (disposed || !container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      // Slightly pull back on narrow portrait containers so sculpture never clips
      camera.position.z = w < 420 ? 7.1 : 6.2;
      camera.updateProjectionMatrix();
      activeRenderer.setSize(w, h, false);
      if (prefersReducedMotion) {
        renderFrame();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const ndc = normalizePointerToNdc(e.clientX, e.clientY, rect);
      pointerTarget.x = ndc.x;
      pointerTarget.y = ndc.y;
    };

    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };

    const handleContextRestored = () => {
      setUseFallback(false);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const afterDraw = (cb: () => void) => {
      const gl = activeRenderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 90);
        }
      };
      frameId = window.setTimeout(poll, 8);
    };

    // Paint first frame cleanly before revealing canvas
    renderFrame();
    setWebglReady(true);

    const tick = () => {
      if (disposed || !animationRunning) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      elapsed += dt;

      pointerCurrent.x = THREE.MathUtils.damp(
        pointerCurrent.x,
        pointerTarget.x,
        3.2,
        dt
      );
      pointerCurrent.y = THREE.MathUtils.damp(
        pointerCurrent.y,
        pointerTarget.y,
        3.2,
        dt
      );

      // Serene floating motion and slow sculptural rotation
      sculptureRoot.position.y = Math.sin(elapsed * 0.65) * 0.09;
      sculptureRoot.rotation.y = elapsed * 0.19 + pointerCurrent.x * 0.42;
      sculptureRoot.rotation.x =
        Math.sin(elapsed * 0.35) * 0.08 - pointerCurrent.y * 0.28;

      satinRing.rotation.z = 0.18 - elapsed * 0.14;
      outerCollar.rotation.y = -0.45 + elapsed * 0.11;
      innerCore.rotation.y = 0.55 - elapsed * 0.26;

      shadowDisc.scale.setScalar(1 + Math.sin(elapsed * 0.65) * 0.045);

      activeRenderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const stopAnimation = () => {
      if (!animationRunning) return;
      animationRunning = false;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      frameId = 0;
    };

    const startAnimation = () => {
      if (
        disposed ||
        prefersReducedMotion ||
        !isInView ||
        document.visibilityState === 'hidden' ||
        animationRunning
      ) {
        return;
      }

      animationRunning = true;
      lastTime = performance.now();
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopAnimation();
      } else {
        startAnimation();
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
            isInView = entry.isIntersecting;
            if (isInView) {
              startAnimation();
            } else {
              stopAnimation();
            }
          });

    intersectionObserver?.observe(container);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    if (!intersectionObserver) {
      const bounds = container.getBoundingClientRect();
      isInView = bounds.bottom > 0 && bounds.top < window.innerHeight;
      startAnimation();
    }

    return () => {
      disposed = true;
      stopAnimation();
      intersectionObserver?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      primaryKnotGeo.dispose();
      satinRingGeo.dispose();
      outerCollarGeo.dispose();
      innerCoreGeo.dispose();
      nodeGeo.dispose();
      shadowGeo.dispose();

      chromeMat.dispose();
      brushedTitaniumMat.dispose();
      graphiteTrimMat.dispose();
      obsidianCoreMat.dispose();
      contactMat.dispose();
      brushedTex.dispose();
      contactTex.dispose();

      envTarget?.dispose();
      pmremGenerator?.dispose();
      activeRenderer.dispose();

      if (canvas.parentElement === mount) {
        mount.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="hero-sculpture-viewport"
      className="relative w-full aspect-square max-w-[540px] lg:max-w-[600px] mx-auto select-none"
    >
      {/* Subtle radial studio halo behind sculpture — zero neon, strictly neutral silver */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8%] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 46% 42%, rgba(185,189,193,0.14) 0%, rgba(32,35,38,0.08) 42%, rgba(21,23,25,0) 72%)',
        }}
      />

      {/* High-resolution rendered sculpture backdrop / fallback */}
      <img
        src={heroSculptureFallback}
        alt="Abstract sculptural chrome and brushed titanium interlocking knot floating in deep charcoal studio light"
        width={1024}
        height={1024}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-contain rounded-full transition-opacity duration-700 ${
          webglReady && !useFallback ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />

      {/* Dedicated WebGL canvas mount */}
      {!useFallback && (
        <div
          ref={mountRef}
          className={`absolute inset-0 transition-opacity duration-700 ${
            webglReady ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
