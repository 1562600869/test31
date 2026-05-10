import * as THREE from 'three';
import { Sun, Planet, SolarSystem } from '../entities';
import { InfoCard } from './InfoCard';

export class Picker {
  private raycaster: THREE.Raycaster;
  private mouse: THREE.Vector2;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private solarSystem: SolarSystem;
  private infoCard: InfoCard;
  private lastHoveredBody: Sun | Planet | null = null;

  constructor(
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    renderer: THREE.WebGLRenderer,
    solarSystem: SolarSystem
  ) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.solarSystem = solarSystem;
    
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.infoCard = new InfoCard();
    
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.renderer.domElement.addEventListener('mousemove', (event) => {
      this.onMouseMove(event);
    });
    
    this.renderer.domElement.addEventListener('mouseleave', () => {
      this.onMouseLeave();
    });
  }

  private findCelestialBody(obj: THREE.Object3D): Sun | Planet | null {
    let current: THREE.Object3D | null = obj;
    
    while (current) {
      if (current.userData && current.userData.isCelestialBody) {
        return this.solarSystem.getPlanetByMesh(current);
      }
      current = current.parent;
    }
    
    return null;
  }

  private onMouseMove(event: MouseEvent): void {
    const rect = this.renderer.domElement.getBoundingClientRect();
    
    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    this.raycaster.setFromCamera(this.mouse, this.camera);
    
    const intersects = this.raycaster.intersectObjects(
      this.scene.children,
      true
    );
    
    if (intersects.length > 0) {
      const hitObject = intersects[0].object;
      const body = this.findCelestialBody(hitObject);
      
      if (body) {
        if (body !== this.lastHoveredBody) {
          this.lastHoveredBody = body;
          document.body.style.cursor = 'pointer';
        }
        
        this.infoCard.show(body, event.clientX, event.clientY);
      } else {
        this.clearHover();
      }
    } else {
      this.clearHover();
    }
  }

  private clearHover(): void {
    if (this.lastHoveredBody !== null) {
      this.lastHoveredBody = null;
      document.body.style.cursor = 'default';
      this.infoCard.hide();
    }
  }

  private onMouseLeave(): void {
    this.clearHover();
  }

  public dispose(): void {
    this.infoCard.dispose();
  }
}
