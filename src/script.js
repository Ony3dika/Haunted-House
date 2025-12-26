import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sky } from "three/examples/jsm/Addons.js";
import { Timer } from "three/addons/misc/Timer.js";
import GUI from "lil-gui";
import { hue, modelScale } from "three/tsl";

/**
 * Base
 */
// Debug
const gui = new GUI({ title: "Haunted House" });
gui.show(false);

// Canvas
const canvas = document.querySelector("canvas.webgl");

// Scene
const scene = new THREE.Scene();

/**
 * House
 */

// Axes Helper
// const axesHelper = new THREE.AxesHelper(3);
// axesHelper.position.y = 4;
// scene.add(axesHelper);

// Textures
const textureLoader = new THREE.TextureLoader();

// Floor
const floorAlpha = textureLoader.load("./floor/alpha.jpg");
const floorColor = textureLoader.load(
  "./floor/snow_01_1k/snow_01_diff_1k.webp"
);
const floorArm = textureLoader.load("./floor/snow_01_1k/snow_01_arm_1k.webp");
const floorNormal = textureLoader.load(
  "./floor/snow_01_1k/snow_01_nor_gl_1k.webp"
);
const floorDisplacement = textureLoader.load(
  "./floor/snow_01_1k/snow_01_disp_1k.webp"
);

floorColor.repeat.set(8, 8);
floorArm.repeat.set(8, 8);
floorNormal.repeat.set(8, 8);
floorDisplacement.repeat.set(8, 8);

floorColor.wrapS = THREE.RepeatWrapping;
floorArm.wrapS = THREE.RepeatWrapping;
floorNormal.wrapS = THREE.RepeatWrapping;
floorDisplacement.wrapS = THREE.RepeatWrapping;

floorColor.wrapT = THREE.RepeatWrapping;
floorArm.wrapT = THREE.RepeatWrapping;
floorNormal.wrapT = THREE.RepeatWrapping;
floorDisplacement.wrapT = THREE.RepeatWrapping;

floorColor.colorSpace = THREE.SRGBColorSpace;

// Wall
const wallColor = textureLoader.load(
  "./wall/plaster_brick_pattern_1k/plaster_brick_pattern_diff_1k.webp"
);
const wallArm = textureLoader.load(
  "./wall/plaster_brick_pattern_1k/plaster_brick_pattern_arm_1k.webp"
);
const wallNormal = textureLoader.load(
  "./wall/plaster_brick_pattern_1k/plaster_brick_pattern_nor_gl_1k.webp"
);
wallColor.colorSpace = THREE.SRGBColorSpace;

// Roof
const roofColor = textureLoader.load(
  "./roof/grey_roof_tiles_02_1k/grey_roof_tiles_02_diff_1k.webp"
);
const roofArm = textureLoader.load(
  "./roof/grey_roof_tiles_02_1k/grey_roof_tiles_02_arm_1k.webp"
);
const roofNormal = textureLoader.load(
  "./roof/grey_roof_tiles_02_1k/grey_roof_tiles_02_nor_gl_1k.webp"
);
roofColor.repeat.set(5, 1);
roofArm.repeat.set(5, 1);
roofNormal.repeat.set(5, 1);

roofColor.wrapS = THREE.RepeatWrapping;
roofArm.wrapS = THREE.RepeatWrapping;
roofNormal.wrapS = THREE.RepeatWrapping;

roofColor.colorSpace = THREE.SRGBColorSpace;

// Bush
const bushColor = textureLoader.load(
  "./bush/snow_field_aerial_1k/snow_field_aerial_col_1k.webp"
);
const bushArm = textureLoader.load(
  "./bush/snow_field_aerial_1k/snow_field_aerial_arm_1k.webp"
);
const bushNormal = textureLoader.load(
  "./bush/snow_field_aerial_1k/snow_field_aerial_nor_gl_1k.webp"
);

bushColor.colorSpace = THREE.SRGBColorSpace;

// Grave
const graveColor = textureLoader.load(
  "./grave/coral_fort_wall_01_1k/coral_fort_wall_01_diff_1k.webp"
);
const graveArm = textureLoader.load(
  "./grave/coral_fort_wall_01_1k/coral_fort_wall_01_arm_1k.webp"
);
const graveNormal = textureLoader.load(
  "./grave/coral_fort_wall_01_1k/coral_fort_wall_01_nor_gl_1k.webp"
);

graveColor.colorSpace = THREE.SRGBColorSpace;

graveColor.repeat.set(0.3, 0.4);
graveArm.repeat.set(0.3, 0.4);
graveNormal.repeat.set(0.3, 0.4);

graveColor.wrapS = THREE.RepeatWrapping;
graveArm.wrapS = THREE.RepeatWrapping;
graveNormal.wrapS = THREE.RepeatWrapping;

// Door
const doorColorTexture = textureLoader.load("./door/color.webp");
const doorAlphaTexture = textureLoader.load("./door/alpha.jpg");
const doorAmbientOcclusionTexture = textureLoader.load(
  "./door/ambientOcclusion.jpg"
);
const doorHeightTexture = textureLoader.load("./door/height.jpg");
const doorNormalTexture = textureLoader.load("./door/normal.jpg");
const doorMetalnessTexture = textureLoader.load("./door/metalness.jpg");
const doorRoughnessTexture = textureLoader.load("./door/roughness.jpg");

doorColorTexture.colorSpace = THREE.SRGBColorSpace;

// Floor
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20, 100, 100),
  new THREE.MeshStandardMaterial({
    // wireframe:true,
    side: THREE.DoubleSide,
    alphaMap: floorAlpha,
    transparent: true,
    map: floorColor,
    aoMap: floorArm,
    roughnessMap: floorArm,
    metalnessMap: floorArm,
    normalMap: floorNormal,
    displacementMap: floorDisplacement,
    displacementScale: 0.3,
    displacementBias: -0.116,
  })
);

gui
  .add(floor.material, "displacementScale")
  .min(0)
  .max(1)
  .step(0.001)
  .name("Floor Displacement Scale");
gui
  .add(floor.material, "displacementBias")
  .min(-1)
  .max(1)
  .step(0.001)
  .name("Floor Bias");

floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// House
const house = new THREE.Group();

scene.add(house);

// Walls
const walls = new THREE.Mesh(
  new THREE.BoxGeometry(4, 2.5, 4),
  new THREE.MeshStandardMaterial({
    map: wallColor,
    aoMap: wallArm,
    metalnessMap: wallArm,
    roughnessMap: wallArm,
    normalMap: wallNormal,
  })
);
walls.position.y = 2.5 / 2;
house.add(walls);

// Roof
const roof = new THREE.Mesh(
  new THREE.ConeGeometry(3.5, 1.5, 4, 1),
  new THREE.MeshStandardMaterial({
    map: roofColor,
    aoMap: roofArm,
    metalnessMap: roofArm,
    roughnessMap: roofArm,
    normalMap: roofNormal,
  })
);
roof.rotation.y = Math.PI * 0.25;
roof.position.y = 2.5 + 0.75;
house.add(roof);

// Door
const door = new THREE.Mesh(
  new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
  new THREE.MeshStandardMaterial({
    map: doorColorTexture,
    color: "#868484",
    transparent: true,
    aoMap: doorAmbientOcclusionTexture,
    alphaMap: doorAlphaTexture,
    displacementMap: doorHeightTexture,
    displacementScale: 0.15,
    displacementBias: -0.04,
    normalMap: doorNormalTexture,
    metalnessMap: doorMetalnessTexture,
    roughnessMap: doorRoughnessTexture,
  })
);

gui.addColor(door.material, "color");
door.position.y = 1.1;
door.position.z = 2 + 0.01;
house.add(door);

// Bushes
const bushGeo = new THREE.SphereGeometry(1, 16, 16);
const bushMat = new THREE.MeshStandardMaterial({
  map: bushColor,
  aoMap: bushArm,
  metalnessMap: bushArm,
  roughnessMap: bushArm,
  normalMap: bushNormal,
});

const bush1 = new THREE.Mesh(bushGeo, bushMat);
bush1.scale.set(0.5, 0.5, 0.5);
bush1.position.set(0.8, 0.2, 2.2);
bush1.rotation.x = -0.75;
house.add(bush1);

const bush2 = new THREE.Mesh(bushGeo, bushMat);
bush2.scale.set(0.25, 0.25, 0.25);
bush2.position.set(1.4, 0.1, 2.1);
bush2.rotation.x = -0.75;
house.add(bush2);

const bush3 = new THREE.Mesh(bushGeo, bushMat);
bush3.scale.set(0.4, 0.4, 0.4);
bush3.position.set(-0.8, 0.1, 2.2);
bush3.rotation.x = -0.75;
house.add(bush3);

const bush4 = new THREE.Mesh(bushGeo, bushMat);
bush4.scale.set(0.15, 0.15, 0.15);
bush4.position.set(-1, 0.05, 2.6);
bush4.rotation.x = -0.75;
house.add(bush4);

// Graves
const graveGeo = new THREE.BoxGeometry(0.6, 0.8, 0.2);
const graveMat = new THREE.MeshStandardMaterial({
  map: graveColor,
  aoMap: graveArm,
  metalnessMap: graveArm,
  roughnessMap: graveArm,
  normalMap: graveNormal,
});

const graves = new THREE.Group();
scene.add(graves);

for (let i = 0; i < 30; i++) {
  const angle = Math.random() * Math.PI * 2;
  const radius = 3 + Math.random() * 4;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const grave = new THREE.Mesh(graveGeo, graveMat);
  grave.position.x = x;
  grave.position.y = 0.4 * Math.random();
  grave.position.z = z;

  grave.rotation.x = (Math.random() - 0.5) * 0.3;
  grave.rotation.y = (Math.random() - 0.5) * 0.3;
  grave.rotation.z = (Math.random() - 0.5) * 0.3;
  graves.add(grave);
}
/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight("#b2daf6", 0.5);
scene.add(ambientLight);

// Directional light
const directionalLight = new THREE.DirectionalLight("#9bd0f6", 1.5);
directionalLight.position.set(3, 2, -8);
scene.add(directionalLight);

// Door Light
const doorLight = new THREE.PointLight("#467bff", 5);
doorLight.position.set(0, 2.2, 2.5);
house.add(doorLight);

// Ghosts
const ghost1 = new THREE.PointLight("#8800ff", 6);
const ghost2 = new THREE.PointLight("#00cc47", 6);
const ghost3 = new THREE.PointLight("#ff0000", 6);
scene.add(ghost1, ghost2, ghost3);
/**
 * Sizes
 */
const sizes = {
  width: window.innerWidth,
  height: window.innerHeight,
};

window.addEventListener("resize", () => {
  // Update sizes
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  // Update camera
  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  // Update renderer
  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);

camera.position.x = 4;
camera.position.y = 2;
camera.position.z = 8;
scene.add(camera);

// Controls
const controls = new OrbitControls(camera, canvas);
controls.maxPolarAngle = Math.PI * 0.49
controls.enablePan = false
controls.enableDamping = true;

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Shadows
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
directionalLight.castShadow = true;
ghost1.castShadow = true;
ghost2.castShadow = true;
ghost3.castShadow = true;

walls.castShadow = true;
walls.receiveShadow = true;
roof.castShadow = true;
floor.receiveShadow = true;

graves.children.forEach((grave) => {
  grave.castShadow = true;
  grave.receiveShadow = true;
});

// Mapping
directionalLight.shadow.mapSize.width = 256;
directionalLight.shadow.mapSize.height = 256;
directionalLight.shadow.camera.top = 8;
directionalLight.shadow.camera.right = 8;
directionalLight.shadow.camera.bottom = -8;
directionalLight.shadow.camera.left = -8;
directionalLight.shadow.camera.near = 1;
directionalLight.shadow.camera.far = 20;

ghost1.shadow.mapSize.width = 256;
ghost1.shadow.mapSize.height = 256;
ghost1.shadow.camera.top = 10;

ghost2.shadow.mapSize.width = 256;
ghost2.shadow.mapSize.height = 256;
ghost2.shadow.camera.top = 10;

ghost3.shadow.mapSize.width = 256;
ghost3.shadow.mapSize.height = 256;
ghost3.shadow.camera.top = 102;

// Sky
const sky = new Sky();
sky.scale.set(100, 100, 100);
sky.material.uniforms["turbidity"].value = 10;
sky.material.uniforms["rayleigh"].value = 3;
sky.material.uniforms["mieCoefficient"].value = 0.1;
sky.material.uniforms["mieDirectionalG"].value = 0.95;
sky.material.uniforms["sunPosition"].value.set(0.3, -0.538, -0.95);
scene.add(sky);

// Fog

scene.fog = new THREE.FogExp2("#02343f", 0.1);

/**
 * Animate
 */
const timer = new Timer();

const tick = () => {
  // Timer
  timer.update();
  const elapsedTime = timer.getElapsed();

  // Ghost
  const ghost1Angle = elapsedTime * 0.5;
  ghost1.position.z = Math.sin(ghost1Angle) * 4;
  ghost1.position.x = Math.cos(ghost1Angle) * 4;
  ghost1.position.y =
    Math.sin(ghost1Angle) *
    Math.sin(ghost1Angle * 2.34) *
    Math.sin(ghost1Angle * 3.45);

  const ghost2Angle = -elapsedTime * 0.28;
  ghost2.position.z = Math.sin(ghost2Angle) * 5;
  ghost2.position.x = Math.cos(ghost2Angle) * 5;
  ghost2.position.y =
    Math.sin(ghost2Angle) *
    Math.sin(ghost2Angle * 2.34) *
    Math.sin(ghost2Angle * 3.45);

  const ghost3Angle = elapsedTime * 0.25;
  ghost3.position.z = Math.sin(ghost3Angle) * 6;
  ghost3.position.x = Math.cos(ghost1Angle) * 6;
  ghost3.position.y =
    Math.sin(ghost3Angle) *
    Math.sin(ghost3Angle * 2.34) *
    Math.sin(ghost3Angle * 3.45);
  // Update controls
  controls.update();

  // Render
  renderer.render(scene, camera);

  // Call tick again on the next frame
  window.requestAnimationFrame(tick);
};

tick();
