"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 100);
    camera.position.z = 6;

    // Soft ambient + directional light
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const dirLight = new THREE.DirectionalLight(0xC8A96E, 1.5);
    dirLight.position.set(3, 4, 5);
    scene.add(dirLight);

    // Create floating spheres
    const spheres: THREE.Mesh[] = [];
    const configs = [
      { r: 1.2, x: 2.5, y: 0.5, z: -1, wireframe: false },
      { r: 0.6, x: -2.8, y: 1.2, z: 0, wireframe: false },
      { r: 0.35, x: 3.5, y: -1.5, z: 1, wireframe: true },
      { r: 0.18, x: -1.5, y: -1.8, z: 0.5, wireframe: false },
      { r: 0.08, x: 0.8, y: 2.2, z: 0.2, wireframe: false },
    ];

    configs.forEach((c) => {
      const geo = new THREE.SphereGeometry(c.r, 32, 32);
      const mat = c.wireframe
        ? new THREE.MeshBasicMaterial({ color: 0xC8A96E, wireframe: true, transparent: true, opacity: 0.25 })
        : new THREE.MeshPhongMaterial({
            color: 0xf0ece6,
            shininess: 90,
            specular: new THREE.Color(0xC8A96E),
            transparent: true,
            opacity: 0.7,
          });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(c.x, c.y, c.z);
      scene.add(mesh);
      spheres.push(mesh);
    });

    // Mouse parallax
    let mouseX = 0, mouseY = 0;
    const onMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMouse);

    // Resize
    const onResize = () => {
      renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);
      camera.aspect = canvas.offsetWidth / canvas.offsetHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    let frame = 0;
    const animate = () => {
      const id = requestAnimationFrame(animate);
      frame += 0.005;
      spheres.forEach((s, i) => {
        s.position.y += Math.sin(frame + i * 1.2) * 0.002;
        s.rotation.y += 0.003;
        s.rotation.x += 0.001;
      });
      camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 0.2 - camera.position.y) * 0.05;
      renderer.render(scene, camera);
      return id;
    };
    const animId = animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} id="three-canvas" />;
}
