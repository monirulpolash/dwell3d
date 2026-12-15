import * as THREE from "three";

export interface HeroSceneOptions {
  /** DOM element that hosts the Three.js WebGL canvas. */
  container: HTMLElement;
}

/**
 * Procedural architectural villa scene for the hero section.
 * Zero external assets: composed from Three.js primitives, shadows,
 * subtle fog, and scroll-driven camera orbit/dolly with gentle idle motion.
 */
export class HeroScene {
  private readonly container: HTMLElement;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly villaGroup: THREE.Group;
  private readonly disposables: Array<{ dispose: () => void }> = [];

  private animationFrameId: number | null = null;
  private targetScrollProgress = 0;
  private currentScrollProgress = 0;
  private elapsedIdleTime = 0;
  private lastTimestamp = 0;
  private isDisposed = false;
  private resizeObserver: ResizeObserver | null = null;
  private reducedMotionQuery: MediaQueryList | null = null;
  private prefersReducedMotion = false;

  constructor({ container }: HeroSceneOptions) {
    this.container = container;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    // Scene & atmospheric fog blending seamlessly into the #f7f5f0 page canvas
    this.scene = new THREE.Scene();
    const backgroundColor = new THREE.Color(0xf7f5f0);
    this.scene.background = backgroundColor;
    this.scene.fog = new THREE.Fog(0xf7f5f0, 18, 46);

    // Camera
    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(13.5, 6.2, 14.5);

    // Renderer (capped DPR at 2 for crispness without GPU overload)
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;

    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.container.appendChild(this.renderer.domElement);

    // Lighting
    this.setupLighting();

    // Architectural massing & landscape
    this.villaGroup = new THREE.Group();
    this.scene.add(this.villaGroup);
    this.buildEnvironment();
    this.buildVilla();
    this.buildTrees();

    // Reduced motion preference
    if (typeof window.matchMedia === "function") {
      this.reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      this.prefersReducedMotion = this.reducedMotionQuery.matches;
      this.reducedMotionQuery.addEventListener("change", this.handleReducedMotionChange);
    }

    // Initial camera pose
    this.updateCamera(0);

    // Resize handling
    window.addEventListener("resize", this.handleResize);
    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(this.handleResize);
      this.resizeObserver.observe(this.container);
    }

    // Render static frame when reduced motion is preferred, otherwise start animation loop
    if (this.prefersReducedMotion) {
      this.renderer.render(this.scene, this.camera);
    } else {
      this.lastTimestamp = performance.now();
      this.animate(this.lastTimestamp);
    }
  }

  /**
   * Feeds normalized scroll progress [0, 1] into the scene camera controller.
   */
  public setScrollProgress(progress: number): void {
    this.targetScrollProgress = Math.min(1, Math.max(0, progress));
  }

  private track<T extends { dispose: () => void }>(resource: T): T {
    this.disposables.push(resource);
    return resource;
  }

  private setupLighting(): void {
    // Warm zenith sky + travertine ground bounce
    const hemiLight = new THREE.HemisphereLight(0xfdfaf3, 0xbab09d, 0.95);
    hemiLight.position.set(0, 20, 0);
    this.scene.add(hemiLight);

    // Low-angle late-afternoon sun for dramatic architectural shadow lines
    const sunLight = new THREE.DirectionalLight(0xfff5e4, 1.85);
    sunLight.position.set(14, 17, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 48;
    const d = 14;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    this.scene.add(sunLight);

    // Subtle cool rim fill from the opposite horizon
    const fillLight = new THREE.DirectionalLight(0xdbe3e6, 0.4);
    fillLight.position.set(-12, 7, -10);
    this.scene.add(fillLight);
  }

  private buildEnvironment(): void {
    // Expansive desert-stone ground plane fading into fog
    const groundGeo = this.track(new THREE.CircleGeometry(48, 64));
    const groundMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xefeae0,
        roughness: 0.95,
        metalness: 0.0,
      })
    );
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;
    this.scene.add(ground);

    // Subtle architectural site grid plinth line
    const plinthGeo = this.track(new THREE.BoxGeometry(13.8, 0.24, 10.6));
    const plinthMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xe2dbd0,
        roughness: 0.85,
        metalness: 0.02,
      })
    );
    const plinth = new THREE.Mesh(plinthGeo, plinthMat);
    plinth.position.set(0.2, 0.12, 0.2);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    this.villaGroup.add(plinth);
  }

  private buildVilla(): void {
    const limestoneMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xf4efe5,
        roughness: 0.78,
        metalness: 0.02,
      })
    );

    const warmStoneMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd9d0c1,
        roughness: 0.82,
        metalness: 0.03,
      })
    );

    const bronzeMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x4b4333,
        roughness: 0.42,
        metalness: 0.45,
      })
    );

    const glassMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x262d2f,
        roughness: 0.14,
        metalness: 0.65,
      })
    );

    // 1. Ground-floor primary living pavilion
    const groundMain = this.addBox(7.2, 2.3, 4.4, limestoneMat, -1.6, 1.39, -1.3);
    groundMain.castShadow = true;
    groundMain.receiveShadow = true;

    // 2. Recessed glazing band facing the pool courtyard
    this.addBox(5.8, 1.85, 0.18, glassMat, -1.6, 1.25, 0.88);

    // 3. Secondary ground wing (guest & gallery wing)
    this.addBox(3.4, 2.1, 5.4, warmStoneMat, 3.6, 1.29, -0.8);
    this.addBox(0.18, 1.65, 3.8, glassMat, 1.88, 1.15, -0.5);

    // 4. Cantilevered upper master volume (offset asymmetrically)
    this.addBox(6.8, 2.15, 4.2, limestoneMat, 0.8, 3.62, -1.5);
    this.addBox(5.4, 1.6, 0.16, glassMat, 0.8, 3.55, 0.56);

    // 5. Thin flat overhanging roof slabs
    this.addBox(8.2, 0.22, 5.6, warmStoneMat, -1.5, 2.65, -0.9);
    this.addBox(7.8, 0.2, 5.2, limestoneMat, 0.9, 4.78, -1.2);

    // 6. Architectural bronze brise-soleil vertical fins along upper terrace
    for (let i = 0; i < 8; i++) {
      this.addBox(0.08, 2.0, 0.34, bronzeMat, -1.8 + i * 0.62, 3.6, 0.72);
    }

    // 7. Courtyard pergola beams projecting toward the pool deck
    this.addBox(0.16, 2.4, 0.16, bronzeMat, -4.6, 1.44, 1.6);
    this.addBox(0.16, 2.4, 0.16, bronzeMat, -0.2, 1.44, 1.6);
    for (let i = 0; i < 7; i++) {
      this.addBox(4.7, 0.12, 0.12, bronzeMat, -2.4, 2.62, -0.2 + i * 0.34);
    }

    // 8. Terrace stone coping & recessed infinity pool
    this.addBox(6.4, 0.12, 3.6, warmStoneMat, -1.5, 0.28, 2.9);

    const poolGeo = this.track(new THREE.PlaneGeometry(5.6, 2.8));
    const poolMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x486666,
        roughness: 0.1,
        metalness: 0.42,
      })
    );
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(-1.5, 0.35, 2.9);
    pool.receiveShadow = true;
    this.villaGroup.add(pool);

    // 9. Low courtyard privacy wall & stepped entry pads
    this.addBox(10.6, 0.95, 0.28, warmStoneMat, -0.4, 0.71, -4.3);
    this.addBox(1.5, 0.08, 1.1, limestoneMat, 3.6, 0.28, 2.8);
    this.addBox(1.5, 0.08, 1.1, limestoneMat, 3.6, 0.28, 4.15);
  }

  private addBox(
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number
  ): THREE.Mesh {
    const geo = this.track(new THREE.BoxGeometry(w, h, d));
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.villaGroup.add(mesh);
    return mesh;
  }

  private buildTrees(): void {
    const trunkMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x6f6252,
        roughness: 0.92,
      })
    );
    const oliveMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x6c7559,
        roughness: 0.86,
        flatShading: true,
      })
    );
    const cypressMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x525d44,
        roughness: 0.88,
        flatShading: true,
      })
    );

    // Clustered low-poly olive trees
    const sphereTrees: Array<[number, number, number, number]> = [
      [-6.1, 0, 2.2, 1.1],
      [-5.6, 0, -2.8, 0.95],
      [6.3, 0, 1.8, 1.05],
      [5.9, 0, -3.5, 0.85],
    ];

    for (const [x, y, z, scale] of sphereTrees) {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const trunkGeo = this.track(new THREE.CylinderGeometry(0.09 * scale, 0.14 * scale, 1.5 * scale, 7));
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.75 * scale;
      trunk.castShadow = true;
      trunk.receiveShadow = true;
      group.add(trunk);

      const crownGeo = this.track(new THREE.IcosahedronGeometry(0.92 * scale, 1));
      const crown = new THREE.Mesh(crownGeo, oliveMat);
      crown.position.y = 1.95 * scale;
      crown.scale.set(1.15, 0.82, 1.05);
      crown.castShadow = true;
      crown.receiveShadow = true;
      group.add(crown);

      const subCrownGeo = this.track(new THREE.IcosahedronGeometry(0.6 * scale, 1));
      const subCrown = new THREE.Mesh(subCrownGeo, oliveMat);
      subCrown.position.set(0.45 * scale, 1.65 * scale, 0.28 * scale);
      subCrown.castShadow = true;
      group.add(subCrown);

      this.villaGroup.add(group);
    }

    // Slender architectural cypress cones
    const coneTrees: Array<[number, number, number, number]> = [
      [-7.2, 0, -0.4, 1.0],
      [6.8, 0, -1.4, 1.15],
      [2.2, 0, -5.2, 0.9],
    ];

    for (const [x, y, z, scale] of coneTrees) {
      const group = new THREE.Group();
      group.position.set(x, y, z);

      const trunkGeo = this.track(new THREE.CylinderGeometry(0.07 * scale, 0.11 * scale, 1.0 * scale, 6));
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.5 * scale;
      trunk.castShadow = true;
      group.add(trunk);

      const coneGeo = this.track(new THREE.ConeGeometry(0.68 * scale, 2.9 * scale, 7));
      const cone = new THREE.Mesh(coneGeo, cypressMat);
      cone.position.y = 2.25 * scale;
      cone.castShadow = true;
      cone.receiveShadow = true;
      group.add(cone);

      this.villaGroup.add(group);
    }
  }

  private updateCamera(idleTime: number): void {
    // Scroll drives a smooth architectural orbit from elevated 3/4 view to closer poolside angle
    const s = this.currentScrollProgress;
    const idleAngle = Math.sin(idleTime * 0.28) * 0.06;

    const azimuth = 0.68 + s * 0.72 + idleAngle;
    const radius = 18.6 - s * 4.4;
    const height = 6.6 - s * 2.2 + Math.cos(idleTime * 0.22) * 0.12;

    const targetX = -0.6 + s * 0.5;
    const targetY = 1.6 - s * 0.3;
    const targetZ = 0.4;

    this.camera.position.set(
      targetX + Math.sin(azimuth) * radius,
      height,
      targetZ + Math.cos(azimuth) * radius
    );
    this.camera.lookAt(targetX, targetY, targetZ);
  }

  private animate = (timestamp: number): void => {
    if (this.isDisposed || this.prefersReducedMotion) return;

    const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05);
    this.lastTimestamp = timestamp;
    this.elapsedIdleTime += dt;

    // Smoothly damp scroll progress toward target
    const lerpFactor = 1 - Math.exp(-6.5 * dt);
    this.currentScrollProgress += (this.targetScrollProgress - this.currentScrollProgress) * lerpFactor;

    this.updateCamera(this.elapsedIdleTime);
    this.renderer.render(this.scene, this.camera);

    this.animationFrameId = window.requestAnimationFrame(this.animate);
  };

  private handleReducedMotionChange = (event: MediaQueryListEvent): void => {
    if (this.isDisposed) return;
    this.prefersReducedMotion = event.matches;

    if (this.prefersReducedMotion) {
      if (this.animationFrameId !== null) {
        window.cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
      }
      this.currentScrollProgress = 0;
      this.elapsedIdleTime = 0;
      this.updateCamera(0);
      this.renderer.render(this.scene, this.camera);
    } else if (this.animationFrameId === null) {
      this.currentScrollProgress = this.targetScrollProgress;
      this.lastTimestamp = performance.now();
      this.animate(this.lastTimestamp);
    }
  };

  private handleResize = (): void => {
    if (this.isDisposed) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);

    if (this.prefersReducedMotion) {
      this.renderer.render(this.scene, this.camera);
    }
  };

  public dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;

    if (this.animationFrameId !== null) {
      window.cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    window.removeEventListener("resize", this.handleResize);
    if (this.reducedMotionQuery) {
      this.reducedMotionQuery.removeEventListener("change", this.handleReducedMotionChange);
      this.reducedMotionQuery = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;

    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
