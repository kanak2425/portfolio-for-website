import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeCanvasProps {
  className?: string;
  intensity?: 'subtle' | 'hero' | 'floating';
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ className = '', intensity = 'hero' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera setup
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 18;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xf3f7ef, 2.5); // Warm gold tint
    mainLight.position.set(10, 15, 10);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5); // Crisp architectural white reflection
    rimLight.position.set(-10, -10, -5);
    scene.add(rimLight);

    const goldLight = new THREE.PointLight(0x6b8050, 3, 30);
    goldLight.position.set(0, 2, 5);
    scene.add(goldLight);

    // Group for objects
    const group = new THREE.Group();
    scene.add(group);

    // Glass Material
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      opacity: 1,
      transparent: true,
      roughness: 0.1,
      metalness: 0.1,
      ior: 1.5,
      thickness: 1.2,
      specularIntensity: 1,
      specularColor: new THREE.Color(0x6b8050),
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    });

    // Gold Metal Accent Material
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0x6b8050,
      metalness: 0.85,
      roughness: 0.2,
    });

    // Dark Slate Accent Material
    const slateMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      transmission: 0.6,
      transparent: true,
      roughness: 0.2,
      metalness: 0.3,
      thickness: 1.5,
    });

    const meshes: { mesh: THREE.Mesh; initialY: number; speed: number; rotX: number; rotY: number }[] = [];

    // Create 3D Objects based on intensity
    const count = intensity === 'hero' ? 6 : 3;

    // 1. Large Glass Sphere
    const sphereGeo = new THREE.SphereGeometry(2.2, 32, 32);
    const sphere = new THREE.Mesh(sphereGeo, glassMaterial);
    sphere.position.set(-7, 2, -2);
    group.add(sphere);
    meshes.push({ mesh: sphere, initialY: 2, speed: 0.8, rotX: 0.002, rotY: 0.003 });

    // 2. Torus Ring (Gold Accent)
    const torusGeo = new THREE.TorusGeometry(2.5, 0.35, 24, 64);
    const torus = new THREE.Mesh(torusGeo, goldMaterial);
    torus.position.set(7.5, -1.5, -1);
    torus.rotation.x = Math.PI / 3;
    torus.rotation.y = Math.PI / 6;
    group.add(torus);
    meshes.push({ mesh: torus, initialY: -1.5, speed: 0.6, rotX: 0.005, rotY: 0.008 });

    // 3. Icosahedron (Floating Glass Polyhedron)
    const icoGeo = new THREE.IcosahedronGeometry(1.6, 0);
    const ico = new THREE.Mesh(icoGeo, glassMaterial);
    ico.position.set(5.5, 4, -3);
    group.add(ico);
    meshes.push({ mesh: ico, initialY: 4, speed: 1.1, rotX: 0.007, rotY: 0.004 });

    if (count > 3) {
      // 4. Smaller Slate Glass Sphere
      const sphereGeo2 = new THREE.SphereGeometry(1.2, 32, 32);
      const sphere2 = new THREE.Mesh(sphereGeo2, slateMaterial);
      sphere2.position.set(-5.5, -3.5, 1);
      group.add(sphere2);
      meshes.push({ mesh: sphere2, initialY: -3.5, speed: 0.9, rotX: 0.003, rotY: 0.005 });

      // 5. Thin Floating Gold Ring
      const ringGeo = new THREE.TorusGeometry(1.5, 0.12, 16, 48);
      const ring = new THREE.Mesh(ringGeo, goldMaterial);
      ring.position.set(-2, 4.5, -4);
      ring.rotation.x = Math.PI / 4;
      group.add(ring);
      meshes.push({ mesh: ring, initialY: 4.5, speed: 0.7, rotX: 0.006, rotY: 0.002 });

      // 6. Floating Crystal Capsule
      const cylinderGeo = new THREE.CylinderGeometry(0.8, 0.8, 2.5, 16);
      const capsule = new THREE.Mesh(cylinderGeo, glassMaterial);
      capsule.position.set(8.5, 2, -4);
      capsule.rotation.z = Math.PI / 4;
      group.add(capsule);
      meshes.push({ mesh: capsule, initialY: 2, speed: 1.0, rotX: 0.004, rotY: 0.006 });
    }

    // Mouse movement response
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetMouseX = (event.clientX / window.innerWidth - 0.5) * 1.5;
      targetMouseY = (event.clientY / window.innerHeight - 0.5) * 1.5;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize listener
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || 500;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      group.rotation.y = mouseX * 0.3;
      group.rotation.x = -mouseY * 0.3;

      // Gentle floating animation
      meshes.forEach(({ mesh, initialY, speed, rotX, rotY }) => {
        mesh.position.y = initialY + Math.sin(elapsedTime * speed) * 0.45;
        mesh.rotation.x += rotX;
        mesh.rotation.y += rotY;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [intensity]);

  return (
    <div
      ref={mountRef}
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
};
