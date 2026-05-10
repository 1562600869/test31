import * as THREE from 'three';
import { CelestialBody } from './CelestialBody';
import type { PlanetData } from '../data/planets';

export class Planet extends CelestialBody {
  private data: PlanetData;
  private orbitAngle: number;
  private orbitLine: THREE.Line;
  private orbitVisible: boolean = true;

  constructor(data: PlanetData) {
    super(data.name, data.nameCn);
    this.data = data;
    this.orbitAngle = Math.random() * Math.PI * 2;
    this.mesh = this.createPlanet();
    this.mesh.userData.isCelestialBody = true;
    this.orbitLine = this.createOrbitLine();
    this.updatePosition();
  }

  private createPlanet(): THREE.Mesh {
    const geometry = new THREE.SphereGeometry(this.data.radius, 32, 32);
    const material = new THREE.MeshStandardMaterial({
      map: this.loadTexture(),
      roughness: 0.8,
      metalness: 0.2
    });
    const mesh = new THREE.Mesh(geometry, material);
    return mesh;
  }

  private getPlanetColors(name: string): [string, string, string] {
    const colorMap: Record<string, [string, string, string]> = {
      'Mercury': ['#8c7853', '#a09069', '#b0a07a'],
      'Venus': ['#ffc649', '#e6be8a', '#f5deb3'],
      'Earth': ['#1e90ff', '#32cd32', '#228b22'],
      'Mars': ['#cd5c5c', '#b22222', '#8b0000'],
      'Jupiter': ['#daa520', '#f4a460', '#cd853f'],
      'Saturn': ['#f0e68c', '#daa520', '#b8860b'],
      'Uranus': ['#87ceeb', '#add8e6', '#b0e0e6'],
      'Neptune': ['#4169e1', '#0000cd', '#191970']
    };
    return colorMap[name] || ['#888888', '#aaaaaa', '#cccccc'];
  }

  private createFallbackTexture(): THREE.Texture {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    
    const colors = this.getPlanetColors(this.data.name);
    
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, colors[0]);
    gradient.addColorStop(0.5, colors[1]);
    gradient.addColorStop(1, colors[2]);
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 20 + 5;
      ctx.fillStyle = `rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.15)`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    return new THREE.CanvasTexture(canvas);
  }

  private loadTexture(): THREE.Texture {
    const fallback = this.createFallbackTexture();
    
    this.textureLoader.load(
      this.data.textureUrl,
      (texture) => {
        if (this.mesh && this.mesh.material) {
          const mat = this.mesh.material as THREE.MeshStandardMaterial;
          mat.map = texture;
          mat.needsUpdate = true;
        }
      },
      undefined,
      () => {
        console.log(`Using fallback texture for ${this.data.name}`);
      }
    );
    
    return fallback;
  }

  private createOrbitLine(): THREE.Line {
    const points: THREE.Vector3[] = [];
    const segments = 128;
    
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      points.push(new THREE.Vector3(
        Math.cos(angle) * this.data.orbitRadius,
        0,
        Math.sin(angle) * this.data.orbitRadius
      ));
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: 0x444444,
      transparent: true,
      opacity: 0.5
    });
    
    const line = new THREE.Line(geometry, material);
    line.userData.isOrbit = true;
    return line;
  }

  public update(deltaTime: number, timeScale: number): void {
    const orbitAngularSpeed = (Math.PI * 2) / this.data.orbitPeriod;
    this.orbitAngle += orbitAngularSpeed * deltaTime * timeScale;
    
    const rotationSpeed = (Math.PI * 2) / this.data.rotationPeriod;
    this.mesh.rotation.y += rotationSpeed * deltaTime * timeScale;
    
    this.updatePosition();
  }

  private updatePosition(): void {
    this.mesh.position.set(
      Math.cos(this.orbitAngle) * this.data.orbitRadius,
      0,
      Math.sin(this.orbitAngle) * this.data.orbitRadius
    );
  }

  public getOrbitLine(): THREE.Line {
    return this.orbitLine;
  }

  public setOrbitVisible(visible: boolean): void {
    this.orbitVisible = visible;
    this.orbitLine.visible = visible;
  }

  public isOrbitVisible(): boolean {
    return this.orbitVisible;
  }

  public getDiameter(): string {
    const km = this.data.realDiameterKm;
    if (km >= 100000) {
      return (km / 10000).toFixed(1) + '万公里';
    }
    return km.toFixed(0) + '公里';
  }

  public getOrbitPeriodDisplay(): string {
    const days = this.data.realOrbitPeriodDays;
    if (days < 365) {
      return days.toFixed(1) + '天';
    }
    return (days / 365).toFixed(2) + '年';
  }

  public getDistanceFromSun(): string {
    return this.data.distanceFromSun;
  }
}
