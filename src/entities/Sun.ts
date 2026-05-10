import * as THREE from 'three';
import { CelestialBody } from './CelestialBody';
import { sunData } from '../data/planets';

export class Sun extends CelestialBody {
  private rotationSpeed: number;

  constructor() {
    super(sunData.name, sunData.nameCn);
    this.rotationSpeed = 0.1;
    this.mesh = this.createSun();
    this.mesh.userData.isCelestialBody = true;
  }

  private createSun(): THREE.Mesh {
    const geometry = new THREE.SphereGeometry(sunData.radius, 64, 64);
    const material = new THREE.MeshBasicMaterial({
      map: this.loadTexture(),
      color: 0xffffcc
    });
    const mesh = new THREE.Mesh(geometry, material);
    
    const glowGeometry = new THREE.SphereGeometry(sunData.radius * 1.2, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.3,
      side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    glow.userData.isGlow = true;
    mesh.add(glow);
    
    return mesh;
  }

  private createFallbackTexture(): THREE.Texture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    
    const gradient = ctx.createRadialGradient(256, 128, 0, 256, 128, 256);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.3, '#ffcc00');
    gradient.addColorStop(0.6, '#ff9900');
    gradient.addColorStop(1, '#ff6600');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < 100; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 15 + 5;
      ctx.fillStyle = `rgba(255, ${Math.floor(Math.random() * 100 + 155)}, 0, 0.3)`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    return new THREE.CanvasTexture(canvas);
  }

  private loadTexture(): THREE.Texture {
    const fallback = this.createFallbackTexture();
    
    this.textureLoader.load(
      sunData.textureUrl,
      (texture) => {
        if (this.mesh && this.mesh.material) {
          const mat = this.mesh.material as THREE.MeshBasicMaterial;
          mat.map = texture;
          mat.needsUpdate = true;
        }
      },
      undefined,
      () => {
        console.log('Using fallback texture for Sun (remote texture unavailable)');
      }
    );
    
    return fallback;
  }

  public update(deltaTime: number, timeScale: number): void {
    this.mesh.rotation.y += this.rotationSpeed * deltaTime * timeScale;
  }
}
