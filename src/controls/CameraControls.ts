import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export class CameraControls {
  private controls: OrbitControls;
  private camera: THREE.PerspectiveCamera;
  
  private isFocusing: boolean = false;
  private focusStartPosition: THREE.Vector3 = new THREE.Vector3();
  private focusStartTarget: THREE.Vector3 = new THREE.Vector3();
  private focusTargetPosition: THREE.Vector3 = new THREE.Vector3();
  private focusTargetTarget: THREE.Vector3 = new THREE.Vector3();
  private focusProgress: number = 0;
  private focusDuration: number = 1.5;

  constructor(camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer) {
    this.camera = camera;
    this.controls = new OrbitControls(camera, renderer.domElement);
    this.setupControls();
  }

  private setupControls(): void {
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enablePan = true;
    this.controls.enableZoom = true;
    this.controls.enableRotate = true;
    this.controls.minDistance = 0.1;
    this.controls.maxDistance = 1000;
    this.controls.maxPolarAngle = Math.PI;
  }

  public focusOn(target: THREE.Object3D, distanceMultiplier: number = 5): void {
    const boundingBox = new THREE.Box3().setFromObject(target);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    boundingBox.getSize(size);
    boundingBox.getCenter(center);
    
    const maxDim = Math.max(size.x, size.y, size.z);
    const distance = Math.max(maxDim * distanceMultiplier, 5);
    
    const cameraOffset = new THREE.Vector3(distance * 0.5, distance * 0.5, distance);
    const targetPos = center.clone().add(cameraOffset);
    
    this.focusStartPosition.copy(this.camera.position);
    this.focusStartTarget.copy(this.controls.target);
    this.focusTargetPosition.copy(targetPos);
    this.focusTargetTarget.copy(center);
    this.focusProgress = 0;
    this.isFocusing = true;
    this.controls.enabled = false;
  }

  public update(deltaTime: number): void {
    if (this.isFocusing) {
      this.focusProgress += deltaTime / this.focusDuration;
      
      if (this.focusProgress >= 1) {
        this.focusProgress = 1;
        this.isFocusing = false;
        this.controls.enabled = true;
      }
      
      const t = this.easeInOutCubic(this.focusProgress);
      
      this.camera.position.lerpVectors(
        this.focusStartPosition,
        this.focusTargetPosition,
        t
      );
      this.controls.target.lerpVectors(
        this.focusStartTarget,
        this.focusTargetTarget,
        t
      );
    }
    
    this.controls.update();
  }

  private easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  public setTarget(target: THREE.Vector3): void {
    this.controls.target.copy(target);
  }

  public getTarget(): THREE.Vector3 {
    return this.controls.target.clone();
  }

  public dispose(): void {
    this.controls.dispose();
  }
}
