import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface QuantumVisualizerProps {
  intensity: number;
  objects: number;
  entanglementLevel: number;
}

export default function QuantumVisualizer({ intensity, objects, entanglementLevel }: QuantumVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    containerRef.current.appendChild(renderer.domElement);

    // GROUPS
    const coreGroup = new THREE.Group();
    const geospatialGroup = new THREE.Group();
    scene.add(coreGroup);
    scene.add(geospatialGroup);

    // THE 20-FOOT LIVE GRID (PERSPECTIVE PLANE)
    const gridSize = 40;
    const gridDivisions = 20;
    const gridHelper = new THREE.GridHelper(gridSize, gridDivisions, 0xF27D26, 0x333333);
    gridHelper.position.y = -5;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.2;
    scene.add(gridHelper);

    // RIGOR GRID (HEX GRID)
    const rigorGridSize = 60;
    const rigorGridDivisions = 30;
    const rigorGridHelper = new THREE.GridHelper(rigorGridSize, rigorGridDivisions, 0x00FF00, 0x002200);
    rigorGridHelper.position.y = -5.01;
    rigorGridHelper.material.transparent = true;
    rigorGridHelper.material.opacity = 0.1;
    scene.add(rigorGridHelper);

    // EVOLUTIONARY NODES (LARGE PULSING BLOBS)
    const evolutionaryGroup = new THREE.Group();
    scene.add(evolutionaryGroup);
    const blobGeometry = new THREE.SphereGeometry(1, 32, 32);
    const blobs: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const blobMaterial = new THREE.MeshPhongMaterial({
        color: 0x00FF00,
        transparent: true,
        opacity: 0.1,
        emissive: 0x00FF00,
        emissiveIntensity: 0.2
      });
      const blob = new THREE.Mesh(blobGeometry, blobMaterial);
      blob.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 10);
      evolutionaryGroup.add(blob);
      blobs.push(blob);
    }

    // GEOSPATIAL GLOBE
    const globeGeometry = new THREE.SphereGeometry(3, 64, 64);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x111111,
      emissive: 0xF27D26,
      emissiveIntensity: 0.1,
      wireframe: true,
      transparent: true,
      opacity: 0.4
    });
    const globe = new THREE.Mesh(globeGeometry, globeMaterial);
    geospatialGroup.add(globe);

    // ATMOSPHERE HALO
    const haloGeometry = new THREE.SphereGeometry(3.2, 64, 64);
    const haloMaterial = new THREE.MeshBasicMaterial({
      color: 0x00FF00,
      transparent: true,
      opacity: 0.05,
      side: THREE.BackSide
    });
    const halo = new THREE.Mesh(haloGeometry, haloMaterial);
    geospatialGroup.add(halo);

    // PARTICLES (QUANTUM CLOUD)
    const particleCount = 200;
    const particlesGeometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 15;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      color: 0x00FF00,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending
    });
    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);

    // AUDIO OBJECTS AS GEOSPATIAL NODES
    const audioObjects: THREE.Mesh[] = [];
    const geometry = new THREE.SphereGeometry(0.1, 16, 16);
    
    for (let i = 0; i < objects; i++) {
      const material = new THREE.MeshBasicMaterial({ 
        color: i % 2 === 0 ? 0xF27D26 : 0x00FF00,
        transparent: true,
        opacity: 0.8
      });
      const mesh = new THREE.Mesh(geometry, material);
      
      // Map to globe surface
      const lat = (Math.random() - 0.5) * Math.PI;
      const lon = Math.random() * Math.PI * 2;
      const r = 3.1;
      
      mesh.position.set(
        r * Math.cos(lat) * Math.cos(lon),
        r * Math.sin(lat),
        r * Math.cos(lat) * Math.sin(lon)
      );
      
      geospatialGroup.add(mesh);
      audioObjects.push(mesh);
    }

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xF27D26, 2, 20);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // THIRD PERSON OBSERVATION CAMERA ANGLE
    camera.position.set(8, 6, 12);
    camera.lookAt(0, 0, 0);

    // ANIMATION
    let frame = 0;
    const animate = () => {
      requestAnimationFrame(animate);
      frame += 0.01 * intensity;

      geospatialGroup.rotation.y += 0.002;
      particleMesh.rotation.y += 0.001;

      audioObjects.forEach((obj, idx) => {
        const pulse = 1 + Math.sin(frame * 3 + idx) * 0.3;
        obj.scale.set(pulse, pulse, pulse);
      });

      blobs.forEach((blob, idx) => {
        const pulse = 1 + Math.sin(frame * 0.5 + idx) * 0.2;
        blob.scale.set(pulse, pulse, pulse);
        blob.position.y += Math.sin(frame * 0.2 + idx) * 0.01;
      });

      renderer.render(scene, camera);
    };

    animate();

    // RESIZE HANDLING
    const handleResize = () => {
      if (!containerRef.current) return;
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeChild(renderer.domElement);
      geometry.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
    };
  }, [intensity, objects, entanglementLevel]);

  return (
    <div ref={containerRef} className="w-full h-full relative">
      <div className="absolute top-4 left-4 font-mono text-[8px] text-[#8E9299] uppercase tracking-widest pointer-events-none">
        QHAS Mapping: 7th Order Ambisonics <br/>
        Spatial Field: {objects} Objects Active
      </div>
    </div>
  );
}
