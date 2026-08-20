import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface Hero3DCanvasProps {
  interactive?: boolean;
}

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ interactive = true }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightingMode, setLightingMode] = useState<'olive' | 'white' | 'monolith'>('olive');
  const [isLoaded, setIsLoaded] = useState(false);

  // References to three objects for runtime mode updates
  const sceneRef = useRef<THREE.Scene | null>(null);
  const lightsRef = useRef<{
    pointLight1: THREE.PointLight;
    pointLight2: THREE.PointLight;
    spotLight: THREE.SpotLight;
    ambientLight: THREE.AmbientLight;
    mainKeyLight: THREE.DirectionalLight;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // 2. Camera setup - starts at higher architectural elevation for cinematic glide
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 2.2, 9.0);

    // 3. Renderer setup with high quality, ACESFilmic tone mapping & antialiasing
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // 4. Architectural Lighting System (Olive Green & Crisp White Palette)
    const ambientLight = new THREE.AmbientLight(0xd5dfca, 0.7);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    mainKeyLight.position.set(6, 9, 6);
    mainKeyLight.castShadow = true;
    scene.add(mainKeyLight);

    const rimLight = new THREE.DirectionalLight(0xa3bc81, 2.0);
    rimLight.position.set(-6, -3, -5);
    scene.add(rimLight);

    // Dynamic point lights for specular gleams on facets
    const pointLight1 = new THREE.PointLight(0xffffff, 3.2, 16);
    pointLight1.position.set(2.5, 3.5, 2.5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa3bc81, 2.8, 14);
    pointLight2.position.set(-2.5, -2, 2.5);
    scene.add(pointLight2);

    const spotLight = new THREE.SpotLight(0xffffff, 4.0);
    spotLight.position.set(0, 7, 5);
    spotLight.angle = Math.PI / 5.5;
    spotLight.penumbra = 0.85;
    spotLight.decay = 2;
    scene.add(spotLight);

    lightsRef.current = { pointLight1, pointLight2, spotLight, ambientLight, mainKeyLight };

    // 5. 3D Architectural Geometric Core (Monolith, Golden/Olive Wireframe & Orbital Rings)
    const masterGroup = new THREE.Group();
    masterGroup.scale.set(0.1, 0.1, 0.1); // Initial scale for smooth opening expansion
    scene.add(masterGroup);

    // Materials - High Realism PBR Physical Materials (Olive & Pure White)
    const luxuryPrismMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x223018,
      emissive: 0x0f170b,
      roughness: 0.1,
      metalness: 0.85,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 0.98,
      ior: 1.65,
      transparent: true,
      opacity: 0.94,
    });

    const pureWhiteChromeMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.95,
      emissive: 0x111810,
      emissiveIntensity: 0.2,
    });

    const oliveAccentMaterial = new THREE.MeshStandardMaterial({
      color: 0xa3bc81,
      roughness: 0.22,
      metalness: 0.88,
      emissive: 0x2d3a20,
      emissiveIntensity: 0.25,
    });

    // Primary Faceted Crystal / Monolith (Icosahedron)
    const monolithGeo = new THREE.IcosahedronGeometry(1.6, 0);
    const monolithMesh = new THREE.Mesh(monolithGeo, luxuryPrismMaterial);
    monolithMesh.castShadow = true;
    monolithMesh.receiveShadow = true;
    masterGroup.add(monolithMesh);

    // Architectural White & Olive Wireframe Grid Lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.62, 0);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    masterGroup.add(wireMesh);

    // Inner Core Pure White Diamond Gem
    const coreGeo = new THREE.OctahedronGeometry(0.78, 0);
    const coreMesh = new THREE.Mesh(coreGeo, pureWhiteChromeMaterial);
    masterGroup.add(coreMesh);

    // Orbital Precision Rings (Crisp White and Olive)
    const ring1Geo = new THREE.TorusGeometry(2.35, 0.024, 32, 100);
    const ring1Mesh = new THREE.Mesh(ring1Geo, oliveAccentMaterial);
    ring1Mesh.rotation.x = Math.PI / 3.2;
    masterGroup.add(ring1Mesh);

    const ring2Geo = new THREE.TorusGeometry(2.75, 0.018, 32, 100);
    const ring2Mesh = new THREE.Mesh(ring2Geo, pureWhiteChromeMaterial);
    ring2Mesh.rotation.y = Math.PI / 4;
    ring2Mesh.rotation.x = -Math.PI / 5.5;
    masterGroup.add(ring2Mesh);

    // Floating Satellite Geometric Nodes (Pure White & Olive)
    const nodeGeo = new THREE.OctahedronGeometry(0.15, 0);
    const nodes: THREE.Mesh[] = [];
    const nodeCount = 8;
    for (let i = 0; i < nodeCount; i++) {
      const isWhite = i % 2 === 0;
      const node = new THREE.Mesh(nodeGeo, isWhite ? pureWhiteChromeMaterial : oliveAccentMaterial);
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.45 + (i % 2) * 0.35;
      node.position.set(
        Math.cos(angle) * radius,
        (Math.sin(angle * 2) * 0.4),
        Math.sin(angle) * radius
      );
      masterGroup.add(node);
      nodes.push(node);
    }

    // 6. 3D Particle Constellation (Crisp White & Olive Glowing Starfield)
    const particleCount = 190;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;
      positions[i + 1] = (Math.random() - 0.5) * 12;
      positions[i + 2] = (Math.random() - 0.5) * 10 - 1;
      scales[i / 3] = Math.random() * 0.8 + 0.2;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Custom Particle Canvas Texture (White & Soft Olive Core)
    const canvasPoint = document.createElement('canvas');
    canvasPoint.width = 32;
    canvasPoint.height = 32;
    const ctx = canvasPoint.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.35, 'rgba(204, 219, 192, 0.7)');
      gradient.addColorStop(1, 'rgba(56, 70, 43, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 32, 32);
    }
    const particleTexture = new THREE.CanvasTexture(canvasPoint);

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.16,
      map: particleTexture,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 7. Mouse interaction with fluid damping
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = x;
      mouse.targetY = y;
    };

    const handleMouseLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    if (interactive) {
      window.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    // 8. Resize handling with ResizeObserver
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // 9. Animation Loop - Professional Architectural Opening Transition
    let animationFrameId: number;
    const clock = new THREE.Clock();
    let openingProgress = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Professional Opening Animation (Quintic Ease-Out Glide & Assembly)
      if (openingProgress < 1.0) {
        openingProgress += delta * 0.65; // ~1.5s total smooth entrance
        const t = Math.min(1.0, openingProgress);
        
        // High-end Quintic Ease-Out curve for architectural precision
        const ease = 1 - Math.pow(1 - t, 4);

        // Camera smoothly glides from 9.0 elevation to crisp focal distance 4.65
        camera.position.z = 9.0 - (ease * 4.35);
        camera.position.y = 2.2 - (ease * 2.0);

        // Master 3D structure scales smoothly into existence
        const scaleVal = 0.1 + ease * 0.9;
        masterGroup.scale.set(scaleVal, scaleVal, scaleVal);

        // Wireframe rotates into alignment
        wireMesh.rotation.y = (1 - ease) * Math.PI * 0.8;

        if (t >= 0.98 && !isLoaded) {
          setIsLoaded(true);
        }
      }

      // Smooth mouse interpolation (Damping / Lerping)
      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      // Master 3D structure continuous smooth architectural rotation
      masterGroup.rotation.y = elapsedTime * 0.28 + mouse.x * 0.65;
      masterGroup.rotation.x = Math.sin(elapsedTime * 0.22) * 0.12 - mouse.y * 0.5;
      masterGroup.rotation.z = Math.cos(elapsedTime * 0.18) * 0.06;

      // Independent counter-rotations
      monolithMesh.rotation.y = -elapsedTime * 0.08;
      coreMesh.rotation.y = elapsedTime * 0.55;
      coreMesh.rotation.z = elapsedTime * 0.35;
      wireMesh.rotation.y = -elapsedTime * 0.08;

      ring1Mesh.rotation.z = elapsedTime * 0.22;
      ring2Mesh.rotation.z = -elapsedTime * 0.26;

      // Orbiting satellites
      nodes.forEach((node, idx) => {
        const speed = 0.45 + idx * 0.08;
        const currentAngle = (idx / nodeCount) * Math.PI * 2 + elapsedTime * speed;
        const radius = 2.45 + Math.sin(elapsedTime * 1.8 + idx) * 0.18;
        node.position.x = Math.cos(currentAngle) * radius;
        node.position.z = Math.sin(currentAngle) * radius;
        node.position.y = Math.sin(currentAngle * 2 + elapsedTime) * 0.5;
        node.rotation.x += delta * 1.8;
        node.rotation.y += delta * 1.4;
      });

      // Move point lights dynamically for real-time specular highlights
      pointLight1.position.x = Math.sin(elapsedTime * 1.1) * 3 + mouse.x * 2;
      pointLight1.position.y = Math.cos(elapsedTime * 0.85) * 3 + mouse.y * 2;
      pointLight2.position.x = -Math.sin(elapsedTime * 0.75) * 3;
      pointLight2.position.y = -Math.cos(elapsedTime * 0.95) * 3;

      // Ambient floating particles
      particles.rotation.y = elapsedTime * 0.04 + mouse.x * 0.08;
      particles.rotation.x = elapsedTime * 0.02 + mouse.y * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // 10. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (interactive) {
        window.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      // Dispose resources cleanly
      monolithGeo.dispose();
      wireGeo.dispose();
      coreGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      nodeGeo.dispose();
      particleGeometry.dispose();
      luxuryPrismMaterial.dispose();
      pureWhiteChromeMaterial.dispose();
      oliveAccentMaterial.dispose();
      wireMat.dispose();
      particleMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, [interactive]);

  // High-End Lighting preset switcher strictly in Olive Green and Crisp White
  const handleLightingChange = (mode: 'olive' | 'white' | 'monolith') => {
    setLightingMode(mode);
    if (!lightsRef.current) return;
    const { pointLight1, pointLight2, spotLight, ambientLight, mainKeyLight } = lightsRef.current;

    if (mode === 'olive') {
      pointLight1.color.setHex(0xffffff);
      pointLight2.color.setHex(0xa3bc81);
      spotLight.color.setHex(0xffffff);
      ambientLight.color.setHex(0xd5dfca);
      mainKeyLight.color.setHex(0xffffff);
    } else if (mode === 'white') {
      pointLight1.color.setHex(0xffffff);
      pointLight2.color.setHex(0xf3f4f6);
      spotLight.color.setHex(0xffffff);
      ambientLight.color.setHex(0xe5e7eb);
      mainKeyLight.color.setHex(0xffffff);
    } else if (mode === 'monolith') {
      pointLight1.color.setHex(0xa3bc81);
      pointLight2.color.setHex(0x6b8050);
      spotLight.color.setHex(0xccdcc0);
      ambientLight.color.setHex(0x38462b);
      mainKeyLight.color.setHex(0xffffff);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[420px] md:min-h-[520px] flex items-center justify-center">
      {/* 3D WebGL Canvas Container */}
      <div
        ref={containerRef}
        className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing pointer-events-auto"
      />

      {/* Real-time 3D Scene Controls & Olive/White Indicator Pill */}
      <div className="absolute bottom-3 inset-x-0 flex flex-wrap items-center justify-between px-6 z-20 pointer-events-none">
        <div className="flex items-center gap-2 bg-[#1C2513]/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#6B8050]/50 shadow-xl pointer-events-auto">
          <span className="w-2 h-2 rounded-full bg-white animate-ping inline-block" />
          <span className="text-[11px] font-bold uppercase tracking-wider text-white">
            Interactive 3D WebGL Core
          </span>
        </div>

        {/* 3D Lighting Mode Selector (Strictly Olive & White Palette) */}
        <div className="hidden sm:flex items-center gap-1.5 bg-[#1C2513]/90 backdrop-blur-md p-1 rounded-full border border-[#6B8050]/50 shadow-xl pointer-events-auto">
          <button
            onClick={() => handleLightingChange('olive')}
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
              lightingMode === 'olive'
                ? 'bg-white text-[#1C2513] shadow-md font-extrabold'
                : 'text-[#CCDBC0] hover:text-white'
            }`}
          >
            Olive Studio
          </button>
          <button
            onClick={() => handleLightingChange('white')}
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
              lightingMode === 'white'
                ? 'bg-white text-[#1C2513] shadow-md font-extrabold'
                : 'text-[#CCDBC0] hover:text-white'
            }`}
          >
            Pure White
          </button>
          <button
            onClick={() => handleLightingChange('monolith')}
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all ${
              lightingMode === 'monolith'
                ? 'bg-white text-[#1C2513] shadow-md font-extrabold'
                : 'text-[#CCDBC0] hover:text-white'
            }`}
          >
            Monolith
          </button>
        </div>
      </div>
    </div>
  );
};
