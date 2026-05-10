import * as THREE from 'three';

export abstract class CelestialBody {
  public mesh!: THREE.Mesh;
  public name: string;
  public nameCn: string;
  
  protected textureLoader: THREE.TextureLoader;

  constructor(name: string, nameCn: string) {
    this.name = name;
    this.nameCn = nameCn;
    this.textureLoader = new THREE.TextureLoader();
    this.textureLoader.crossOrigin = 'anonymous';
  }

  public abstract update(deltaTime: number, timeScale: number): void;
}
