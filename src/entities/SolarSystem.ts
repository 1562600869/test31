import * as THREE from 'three';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { planetDataList } from '../data/planets';

export class SolarSystem {
  public sun: Sun;
  public planets: Planet[] = [];
  public group: THREE.Group;
  
  private timeScale: number = 1;

  constructor() {
    this.group = new THREE.Group();
    this.sun = new Sun();
    this.group.add(this.sun.mesh);
    
    this.createPlanets();
  }

  private createPlanets(): void {
    for (const data of planetDataList) {
      const planet = new Planet(data);
      this.planets.push(planet);
      this.group.add(planet.mesh);
      this.group.add(planet.getOrbitLine());
    }
  }

  public update(deltaTime: number): void {
    this.sun.update(deltaTime, this.timeScale);
    for (const planet of this.planets) {
      planet.update(deltaTime, this.timeScale);
    }
  }

  public setTimeScale(scale: number): void {
    this.timeScale = scale;
  }

  public getTimeScale(): number {
    return this.timeScale;
  }

  public setOrbitsVisible(visible: boolean): void {
    for (const planet of this.planets) {
      planet.setOrbitVisible(visible);
    }
  }

  public getCelestialBodies(): THREE.Object3D[] {
    const bodies: THREE.Object3D[] = [this.sun.mesh];
    for (const planet of this.planets) {
      bodies.push(planet.mesh);
    }
    return bodies;
  }

  public getPlanetByMesh(mesh: THREE.Object3D): Planet | Sun | null {
    if (mesh === this.sun.mesh || this.isDescendantOf(mesh, this.sun.mesh)) {
      return this.sun;
    }
    for (const planet of this.planets) {
      if (mesh === planet.mesh || this.isDescendantOf(mesh, planet.mesh)) {
        return planet;
      }
    }
    return null;
  }

  private isDescendantOf(descendant: THREE.Object3D, ancestor: THREE.Object3D): boolean {
    let current = descendant;
    while (current.parent) {
      if (current.parent === ancestor) {
        return true;
      }
      current = current.parent;
    }
    return false;
  }

  public getPlanetByName(name: string): Planet | Sun | null {
    if (name === 'Sun' || name === '太阳') {
      return this.sun;
    }
    for (const planet of this.planets) {
      if (planet.name === name || planet.nameCn === name) {
        return planet;
      }
    }
    return null;
  }

  public getAllPlanetNames(): { name: string; nameCn: string }[] {
    return [
      { name: 'Sun', nameCn: '太阳' },
      ...this.planets.map(p => ({ name: p.name, nameCn: p.nameCn }))
    ];
  }
}
