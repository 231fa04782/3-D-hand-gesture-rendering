import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Hands, Results, HAND_CONNECTIONS } from '@mediapipe/hands';
import { Camera } from '@mediapipe/camera_utils';
import { drawConnectors, drawLandmarks } from '@mediapipe/drawing_utils';

export class Mark5Engine {
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private renderer: THREE.WebGLRenderer | null = null;
  private model: THREE.Group | null = null;
  private mixer: THREE.AnimationMixer | null = null;
  private clock = new THREE.Clock();

  private hands: Hands | null = null;
  private videoCamera: Camera | null = null;

  // State
  private baseScale = 1;
  private isPinching = false;
  private wasPinching = false;
  private isTwoHandPinching = false;
  private grabAnchorHandDist = 0;
  private grabAnchorX = 0;
  private grabAnchorY = 0;
  private modelBaseRotateX = 0;
  private modelBaseRotateY = 0;
  private modelBasePosX = 0;
  private modelBasePosY = 0;
  private modelBaseScale = 1;

  public targetRotationX = 0;
  public targetRotationY = 0;
  public targetPositionX = 0;
  public targetPositionY = 0;
  public targetScale = 1;
  public mode = "rotate";

  public onTrackingStatusChange?: (isTracking: boolean, gesture: string) => void;
  private animationId = 0;

  constructor(
    private canvas: HTMLCanvasElement,
    private video: HTMLVideoElement,
    private guidesCanvas: HTMLCanvasElement,
    private modelUrl?: string
  ) {}

  public init() {
    this.scene = new THREE.Scene();
    this.scene.background = null;

    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(0, 1, 3);

    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(2, 2, 5);
    this.scene.add(light);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));

    const loader = new GLTFLoader();
    if (this.modelUrl) {
      this.loadModel(this.modelUrl);
    }

    this.setupMediaPipe();
    this.animate();
  }

  public loadModel(url: string) {
    const loader = new GLTFLoader();
    loader.load(url, (gltf) => {
      if (this.model) this.scene?.remove(this.model);
      
      this.model = gltf.scene;
      const box = new THREE.Box3().setFromObject(this.model);
      const center = box.getCenter(new THREE.Vector3());
      this.model.position.sub(center);

      this.baseScale = this.model.scale.x;
      this.targetScale = this.baseScale;
      this.scene!.add(this.model);

      if (gltf.animations && gltf.animations.length > 0) {
        this.mixer = new THREE.AnimationMixer(this.model);
        this.mixer.clipAction(gltf.animations[0]).play();
      }
    });
  }


  private setupMediaPipe() {
    this.hands = new Hands({ locateFile: (f) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${f}` });
    this.hands.setOptions({
      maxNumHands: 2,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7
    });

    this.hands.onResults((results) => {
      const guidesCtx = this.guidesCanvas.getContext("2d");
      if (guidesCtx) {
        if (this.video.videoWidth > 0 && this.guidesCanvas.width !== this.video.videoWidth) {
          this.guidesCanvas.width = this.video.videoWidth;
          this.guidesCanvas.height = this.video.videoHeight;
        }
        guidesCtx.save();
        guidesCtx.clearRect(0, 0, this.guidesCanvas.width, this.guidesCanvas.height);

        let isTracking = false;
        let gestureName = "None";

        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
          isTracking = true;
          gestureName = results.multiHandLandmarks.length > 1 ? "Two Hands" : "Open Hand";

          for (const landmarks of results.multiHandLandmarks) {
            drawConnectors(guidesCtx, landmarks, HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 3 });
            drawLandmarks(guidesCtx, landmarks, { color: '#FF0000', lineWidth: 2, radius: 4 });
          }

          if (this.model) {
            const hand1 = results.multiHandLandmarks[0];
            const h1Dx = hand1[4].x - hand1[8].x;
            const h1Dy = hand1[4].y - hand1[8].y;
            const pinchDist1 = Math.sqrt(h1Dx * h1Dx + h1Dy * h1Dy);

            if (!this.wasPinching && pinchDist1 < 0.05) this.isPinching = true;
            else if (this.wasPinching && pinchDist1 > 0.15) this.isPinching = false;
            else this.isPinching = this.wasPinching;

            let twoHandsActive = false;
            let currentHandDist = 0;

            if (this.isPinching && results.multiHandLandmarks.length > 1) {
              const hand2 = results.multiHandLandmarks[1];
              const h2Dx = hand2[4].x - hand2[8].x;
              const h2Dy = hand2[4].y - hand2[8].y;
              if (Math.sqrt(h2Dx * h2Dx + h2Dy * h2Dy) < 0.08) {
                twoHandsActive = true;
                const cx1 = (hand1[4].x + hand1[8].x) / 2;
                const cy1 = (hand1[4].y + hand1[8].y) / 2;
                const cx2 = (hand2[4].x + hand2[8].x) / 2;
                const cy2 = (hand2[4].y + hand2[8].y) / 2;
                currentHandDist = Math.hypot(cx2 - cx1, cy2 - cy1);
              }
            }

            if (twoHandsActive) {
              this.wasPinching = false;
              gestureName = "2-Hand Zoom";
              if (!this.isTwoHandPinching) {
                this.grabAnchorHandDist = currentHandDist;
                this.modelBaseScale = this.model.scale.x;
                this.isTwoHandPinching = true;
              }
              const scaleModifier = currentHandDist / this.grabAnchorHandDist;
              this.targetScale = Math.max(0.1 * this.baseScale, Math.min(5 * this.baseScale, this.modelBaseScale * scaleModifier));
            } else if (this.isPinching && !twoHandsActive) {
              this.isTwoHandPinching = false;
              gestureName = `Grab (${this.mode})`;
              const currentX = (hand1[4].x + hand1[8].x) / 2;
              const currentY = (hand1[4].y + hand1[8].y) / 2;

              if (!this.wasPinching) {
                this.grabAnchorX = currentX;
                this.grabAnchorY = currentY;
                this.modelBaseRotateX = this.model.rotation.x;
                this.modelBaseRotateY = this.model.rotation.y;
                this.modelBasePosX = this.model.position.x;
                this.modelBasePosY = this.model.position.y;
                this.wasPinching = true;
              }

              const dx = currentX - this.grabAnchorX;
              const dy = currentY - this.grabAnchorY;

              switch (this.mode) {
                case "move":
                  this.targetPositionX = this.modelBasePosX - (dx * 10);
                  this.targetPositionY = this.modelBasePosY - (dy * 10);
                  break;
                case "rotate":
                  this.targetRotationY = this.modelBaseRotateY - (dx * Math.PI * 2);
                  this.targetRotationX = this.modelBaseRotateX + (dy * Math.PI * 2);
                  break;
                case "precision":
                  this.targetPositionX = this.modelBasePosX - (dx * 2);
                  this.targetPositionY = this.modelBasePosY - (dy * 2);
                  break;
              }
            } else {
              this.wasPinching = false;
              this.isTwoHandPinching = false;
            }
          }
        }
        
        if (this.onTrackingStatusChange) {
          this.onTrackingStatusChange(isTracking, gestureName);
        }
        
        guidesCtx.restore();
      }
    });

    this.videoCamera = new Camera(this.video, {
      onFrame: async () => { await this.hands?.send({ image: this.video }); },
      width: 640, height: 480
    });
    this.videoCamera.start();
  }

  private animate = () => {
    this.animationId = requestAnimationFrame(this.animate);
    if (this.mixer) this.mixer.update(this.clock.getDelta());

    if (this.model) {
      this.model.rotation.x += (this.targetRotationX - this.model.rotation.x) * 0.1;
      this.model.rotation.y += (this.targetRotationY - this.model.rotation.y) * 0.1;
      this.model.position.x += (this.targetPositionX - this.model.position.x) * 0.1;
      this.model.position.y += (this.targetPositionY - this.model.position.y) * 0.1;
      
      const cs = this.model.scale.x;
      const ns = cs + (this.targetScale - cs) * 0.15;
      this.model.scale.set(ns, ns, ns);
    }
    if (this.renderer && this.scene && this.camera) this.renderer.render(this.scene, this.camera);
  };

  public destroy() {
    cancelAnimationFrame(this.animationId);
    this.videoCamera?.stop();
    this.hands?.close();
    this.renderer?.dispose();
  }
}
