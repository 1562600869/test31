import './style.css';
import { SolarSystemScene } from './scene';
import { CameraControls } from './controls';
import { SolarSystem } from './entities';
import { ControlPanel, Picker } from './ui';
import * as THREE from 'three';

class SolarSystemApp {
  private container: HTMLElement;
  private scene: SolarSystemScene;
  private controls: CameraControls;
  private solarSystem: SolarSystem;
  private controlPanel: ControlPanel;
  private picker: Picker;
  private timer: THREE.Timer;

  constructor(containerId: string) {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error(`Container with id "${containerId}" not found`);
    }
    this.container = container;
    this.timer = new THREE.Timer();
    
    this.scene = new SolarSystemScene(this.container);
    this.controls = new CameraControls(this.scene.camera, this.scene.renderer);
    this.solarSystem = new SolarSystem();
    
    this.scene.scene.add(this.solarSystem.group);
    
    this.addStars();
    
    this.controlPanel = new ControlPanel({
      onTimeScaleChange: (scale) => this.solarSystem.setTimeScale(scale),
      onFocusPlanet: (name) => this.focusOnPlanet(name),
      onToggleOrbits: (visible) => this.solarSystem.setOrbitsVisible(visible)
    });
    
    this.picker = new Picker(
      this.scene.scene,
      this.scene.camera,
      this.scene.renderer,
      this.solarSystem
    );
    
    this.scene.animate(() => this.update());
  }

  private addStars(): void {
    const starsGeometry = new THREE.BufferGeometry();
    const starsCount = 2000;
    const positions = new Float32Array(starsCount * 3);
    
    for (let i = 0; i < starsCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 2000;
      positions[i + 1] = (Math.random() - 0.5) * 2000;
      positions[i + 2] = (Math.random() - 0.5) * 2000;
    }
    
    starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.5,
      sizeAttenuation: true
    });
    
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    this.scene.scene.add(stars);
  }

  private focusOnPlanet(name: string): void {
    const planet = this.solarSystem.getPlanetByName(name);
    if (planet) {
      this.controls.focusOn(planet.mesh);
    }
  }

  private update(): void {
    this.timer.update();
    const delta = this.timer.getDelta();
    this.solarSystem.update(delta);
    this.controls.update(delta);
  }

  public dispose(): void {
    this.controlPanel.dispose();
    this.picker.dispose();
    this.controls.dispose();
    this.scene.dispose();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const app = new SolarSystemApp('app');
  
  window.addEventListener('beforeunload', () => {
    app.dispose();
  });
});
