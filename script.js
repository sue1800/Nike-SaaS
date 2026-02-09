// 1. Setup Icons
lucide.createIcons();

// 2. Three.js - The "Dynamic Focus" 3D Node
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / 2 / 600, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ 
    canvas: document.getElementById('shoeCanvas'), 
    alpha: true, 
    antialias: true 
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth > 1024 ? window.innerWidth / 2 : window.innerWidth - 40, 600);

// Create a high-tech wireframe Icosahedron (Geometric focus)
const geometry = new THREE.IcosahedronGeometry(2.5, 1);
const material = new THREE.MeshStandardMaterial({ 
    color: 0x000000, 
    wireframe: true,
    emissive: 0x000000,
    roughness: 0.1
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Lighting for depth
const light = new THREE.PointLight(0xff4500, 2, 50);
light.position.set(5, 5, 5);
scene.add(light);
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

camera.position.z = 6;

function animate3D() {
    requestAnimationFrame(animate3D);
    mesh.rotation.y += 0.005;
    mesh.rotation.x += 0.002;
    renderer.render(scene, camera);
}
animate3D();

// 3. GSAP Animations (Clean & Bold)
const tl = gsap.timeline();
tl.to("#sub-title", { y: 0, duration: 0.8, ease: "power4.out" })
  .from("h1", { y: 100, opacity: 0, duration: 1, ease: "expo.out" }, "-=0.4")
  .from("#hero-text p", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
  .from("#shoeCanvas", { scale: 0.5, opacity: 0, duration: 1.5, ease: "expo.out" }, "-=1");

// 4. Cursor Personality
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
});

// 5. Search Functionality
const searchInput = document.getElementById('searchInput');
const searchOverlay = document.getElementById('searchOverlay');
const searchResults = document.getElementById('searchResults');
const closeSearch = document.getElementById('closeSearch');

const products = [
    { title: "Velocity Dashboard", desc: "Premium Data Analytics", price: "$29.99" },
    { title: "AI Trainer Pro", desc: "Automated Coaching Sync", price: "$49.99" },
    { title: "Biometric Cloud", desc: "Real-time sync storage", price: "$15.00" }
];

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const val = searchInput.value.toLowerCase();
        const found = products.filter(p => p.title.toLowerCase().includes(val));
        
        searchResults.innerHTML = found.map(p => `
            <div class="p-8 border-2 border-zinc-100 hover:border-black transition-all group cursor-pointer">
                <h4 class="nike-font text-4xl mb-2 italic">${p.title}</h4>
                <p class="text-gray-500 mb-4">${p.desc}</p>
                <span class="nike-font text-xl text-orange-600">${p.price}</span>
            </div>
        `).join('') || `<h2 class="nike-font text-4xl">No Data Found</h2>`;

        gsap.to(searchOverlay, { display: 'flex', y: 0, duration: 0.7, ease: "power4.inOut" });
    }
});

closeSearch.addEventListener('click', () => {
    gsap.to(searchOverlay, { y: '100%', duration: 0.5, ease: "power4.inOut", onComplete: () => searchOverlay.style.display = 'none' });
});

// 6. Smooth Page Transitions
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        const layer = document.getElementById('transition-layer');
        gsap.to(layer, { 
            y: "0%", 
            duration: 0.5, 
            ease: "expo.inOut", 
            onComplete: () => {
                setTimeout(() => {
                    gsap.to(layer, { y: "-100%", duration: 0.5, ease: "expo.inOut" });
                }, 400);
            }
        });
    });
});