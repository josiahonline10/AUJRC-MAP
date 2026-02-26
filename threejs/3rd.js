// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe5e5e5);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  document.querySelector(".map-area").clientWidth /
    document.querySelector(".map-area").clientHeight,
  1.0,
  3000
);
camera.position.set(0, 15, 30);

// RENDERER
const renderer = new THREE.WebGLRenderer({
  canvas: document.getElementById("map3d"),
  antialias: true
});
renderer.setSize(
  document.querySelector(".map-area").clientWidth,
  document.querySelector(".map-area").clientHeight
);

// CONTROLS
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.5;
controls.enableZoom = true;
controls.enablePan = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.1;

controls.zoomToCursor = true;
controls.screenSpacePanning = false;
controls.zoomSpeed = 0.8;

// LIGHTS
scene.add(new THREE.AmbientLight(0xffffff, 0.6));

const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);

// ANIMATION
const clock = new THREE.Clock();
const mixers = [];

// LOADER
const loader = new THREE.GLTFLoader();

// MODELS
let campusMap, clinicMap, cbMap, teachersMap, principalMap;
let bursarMap, osaMap, canteenMap, recordsMap, libraryMap;

// hide all models
function hideAllModels() {
  if (campusMap) campusMap.visible = false;
  if (clinicMap) clinicMap.visible = false;
  if (cbMap) cbMap.visible = false;
  if (teachersMap) teachersMap.visible = false;
  if (principalMap) principalMap.visible = false;
  if (bursarMap) bursarMap.visible = false;
  if (osaMap) osaMap.visible = false;
  if (canteenMap) canteenMap.visible = false;
  if (recordsMap) recordsMap.visible = false;
  if (libraryMap) libraryMap.visible = false;
}

// camera focus
function focusModel(model) {
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3()).length();
  const center = box.getCenter(new THREE.Vector3());

  camera.position.copy(center);
  camera.position.x += size * 0.5;
  camera.position.y += size * 0.2;
  camera.position.z += size * 0.10;

  camera.lookAt(center);
  controls.target.copy(center);
  controls.update();
}

// animation setup
function setupAnimation(gltf, model) {
  if (gltf.animations && gltf.animations.length > 0) {
    const mixer = new THREE.AnimationMixer(model);
    gltf.animations.forEach((clip) => {
      mixer.clipAction(clip).play();
    });
    mixers.push(mixer);
  }
}

// LOAD MODELS
loader.load("/map/mainmap.glb", (gltf) => {
  campusMap = gltf.scene;
  scene.add(campusMap);
  setupAnimation(gltf, campusMap);
  focusModel(campusMap);
});

loader.load("/map/clinic.glb", (gltf) => {
  clinicMap = gltf.scene;
  clinicMap.visible = false;
  scene.add(clinicMap);
  setupAnimation(gltf, clinicMap);
});

loader.load("/map/CB.glb", (gltf) => {
  cbMap = gltf.scene;
  cbMap.visible = false;
  scene.add(cbMap);
  setupAnimation(gltf, cbMap);
});

loader.load("/map/teachersfaculty.glb", (gltf) => {
  teachersMap = gltf.scene;
  teachersMap.visible = false;
  scene.add(teachersMap);
  setupAnimation(gltf, teachersMap);
});

loader.load("/map/principal.glb", (gltf) => {
  principalMap = gltf.scene;
  principalMap.visible = false;
  scene.add(principalMap);
  setupAnimation(gltf, principalMap);
});

loader.load("/map/bursar.glb", (gltf) => {
  bursarMap = gltf.scene;
  bursarMap.visible = false;
  scene.add(bursarMap);
  setupAnimation(gltf, bursarMap);
});

loader.load("/map/osa.glb", (gltf) => {
  osaMap = gltf.scene;
  osaMap.visible = false;
  scene.add(osaMap);
  setupAnimation(gltf, osaMap);
});

loader.load("/map/canteen.glb", (gltf) => {
  canteenMap = gltf.scene;
  canteenMap.visible = false;
  scene.add(canteenMap);
  setupAnimation(gltf, canteenMap);
});

loader.load("/map/recordsoffice.glb", (gltf) => {
  recordsMap = gltf.scene;
  recordsMap.visible = false;
  scene.add(recordsMap);
  setupAnimation(gltf, recordsMap);
});

loader.load("/map/library.glb", (gltf) => {
  libraryMap = gltf.scene;
  libraryMap.visible = false;
  scene.add(libraryMap);
  setupAnimation(gltf, libraryMap);
});

// Highlight + Description
function highlightSelectedLocation(selectedItem) {

  document.querySelectorAll(".menu-box li").forEach(item => {
    item.classList.remove("active");
  });

  selectedItem.classList.add("active");

  const img = document.querySelector(".img1");
  const location = selectedItem.dataset.location;

  let description = "";

  switch (location) {
    case "Main Map":
      img.src = "/picture/mainmap.png";
      details = "This is the main map of the campus. It provides an overview of the entire school layout, including all buildings, pathways, and major facilities.";
      description = "This is the full campus map showing all buildings, pathways, and major facilities inside the school.";
      break;

    case "Clinic":
      img.src = "/picture/clinic.jpg";
      details = "The Clinic is Room SHS 101, located on the first floor of the SHS building.";
      description = "A campus medical facility that offers basic healthcare services, first aid, and medical assistance to students, faculty, and staff.";
      break;

    case "Central Building":
      img.src = "/picture/CB.jpg";
      details = "The Central Building (CB) is positioned in the middle of the university, serving as the site of the school’s main stage.";
      description = "CB building used for classroom instruction, housing learning spaces for various academic programs.";
      break;

    case "Teachers Faculty":
      img.src = "/picture/faculty.png";
      details = "The Teacher's Faculty office is positioned in the SHS Building, next to both the clinic and the principal’s office.";
      description = "Designated area for faculty offices, consultations, academic meetings, and coordination with students.";
      break;

    case "Principal Office":
      img.src = "/picture/principal.png";
      details = "The Principal's Office is located inside the administrative section of the Central Building. It is where school management and official concerns are handled.";
      description = "The main administrative office responsible for campus leadership, academic supervision, and institutional management.";
      break;

    case "Bursar":
      img.src = "/picture/bursar.jpg";
      details = "The Bursar is located at CB grounds on the left side of the building beside the office of Guidance";
      description = "Handles student payments, tuition fees, and other financial transactions within the campus.";
      break;

    case "OSA":
      img.src = "/picture/osa.jpg";
      details = "The OSA is located in the Central Building (CB), at the left corner of the stage, beside the canteen.";
      description = "A multi-purpose facility used for sports activities, physical education classes, and school events.";
      break;

    case "Canteen":
      img.src = "/picture/canteen.jpg";
      details = "Upon entering the main gate, the canteen can be found on the left side of the campus";
      description = "Food service area where students and staff can purchase meals, snacks, and refreshments during school hours.";
      break;

    case "Records Office":
      img.src = "/picture/record.jpg";
      details = "The Records Office is located at College Building. near the Comfort room and Stairs.";
      description = "The Records Office is located at College Building. near the Comfort room and Stairs.";
      break;

    case "Library":
      img.src = "/picture/library.jpg";
      details = "The Library is Located at SHS Building Second floor, Behind the stage.";
      description = "A learning resource center offering books, study areas, and research materials to support academic activities.";
      break;

    default:
      img.src = "/picture/mainmap.png";
      details = "Select a location from the menu to see details.";
      description = "You are viewing this facility.";
      break;
  }

  document.getElementById("locationName").innerText = location;
  document.getElementById("locationDetail").innerText = details;
  document.getElementById("locationDescription").innerText = description;
}

// SIDEBAR CLICK
document.querySelectorAll(".menu-box li").forEach(item => {
  item.addEventListener("click", () => {

    const location = item.dataset.location;
    hideAllModels();

    if (location === "Main Map" && campusMap) {
      campusMap.visible = true;
      focusModel(campusMap);
    }

    if (location === "Clinic" && clinicMap) {
      clinicMap.visible = true;
      focusModel(clinicMap);
    }

    if (location === "Central Building" && cbMap) {
      cbMap.visible = true;
      focusModel(cbMap);
    }

    if (location === "Teachers Faculty" && teachersMap) {
      teachersMap.visible = true;
      focusModel(teachersMap);
    }

    if (location === "Principal Office" && principalMap) {
      principalMap.visible = true;
      focusModel(principalMap);
    }

    if (location === "Bursar" && bursarMap) {
      bursarMap.visible = true;
      focusModel(bursarMap);
    }

    if (location === "OSA" && osaMap) {
      osaMap.visible = true;
      focusModel(osaMap);
    }

    if (location === "Canteen" && canteenMap) {
      canteenMap.visible = true;
      focusModel(canteenMap);
    }

    if (location === "Records Office" && recordsMap) {
      recordsMap.visible = true;
      focusModel(recordsMap);
    }

    if (location === "Library" && libraryMap) {
      libraryMap.visible = true;
      focusModel(libraryMap);
    }

    highlightSelectedLocation(item);
  });
});

// ANIMATE LOOP
function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  mixers.forEach(mixer => mixer.update(delta));

  controls.update();
  renderer.render(scene, camera);
}
animate();

// RESIZE FIX
window.addEventListener("resize", () => {
  const width = document.querySelector(".map-area").clientWidth;
  const height = document.querySelector(".map-area").clientHeight;

  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
});
