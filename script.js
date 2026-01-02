        import * as THREE from 'three';
        import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
        import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

        let scene, camera, renderer, model, particles, torus, sphere;
        let models = [];

        function init() {
            scene = new THREE.Scene();
            // Deep space fog
            scene.fog = new THREE.FogExp2(0x020617, 0.02);

            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.set(0, 2, 8);

            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.5; // Increased exposure for neon look
            document.getElementById('canvas-container').appendChild(renderer.domElement);

            // Lighting Setup - Enhanced for Neon Look
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
            scene.add(ambientLight);

            // Main Sky Blue Light
            const mainLight = new THREE.DirectionalLight(0x0ea5e9, 4);
            mainLight.position.set(5, 10, 5);
            scene.add(mainLight);

            // Hot Pink Rim Light
            const pinkLight = new THREE.PointLight(0xd946ef, 10, 50);
            pinkLight.position.set(-10, 5, -5);
            scene.add(pinkLight);

            // Cyan Fill Light
            const cyanLight = new THREE.PointLight(0x22d3ee, 8, 50);
            cyanLight.position.set(10, -5, 5);
            scene.add(cyanLight);

            // Violet Spotlight
            const purpleSpotlight = new THREE.SpotLight(0x8b5cf6, 8);
            purpleSpotlight.position.set(0, 20, 0);
            purpleSpotlight.angle = Math.PI / 6;
            purpleSpotlight.penumbra = 0.5;
            scene.add(purpleSpotlight);

            // Enhanced Particle System (Neon Palette)
            createParticleField(2500, 20, 0x0ea5e9, 0.008); // Sky Blue
            createParticleField(1500, 15, 0xd946ef, 0.012); // Fuchsia
            createParticleField(1000, 10, 0x8b5cf6, 0.015); // Violet

            // Add geometric shapes
            createFloatingShapes();

            // Load multiple models
            loadModels();

            // Orbit Controls (subtle)
            const controls = new OrbitControls(camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.enableZoom = false;
            controls.enablePan = false;
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;

            // Scroll-based fade-in animation
            observeElements();

            animate();
        }

        function createParticleField(count, spread, color, size) {
            const partGeo = new THREE.BufferGeometry();
            const posArray = new Float32Array(count * 3);

            for (let i = 0; i < count * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * spread;
            }
            
            partGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            const partMat = new THREE.PointsMaterial({ 
                size: size, 
                color: color,
                transparent: true,
                opacity: 0.6,
                blending: THREE.AdditiveBlending
            });
            
            const particles = new THREE.Points(partGeo, partMat);
            scene.add(particles);
            models.push({ obj: particles, speed: 0.0002 + Math.random() * 0.0005 });
        }

        function createFloatingShapes() {
            // Torus Knot - Violet
            const torusGeo = new THREE.TorusKnotGeometry(0.8, 0.3, 100, 16);
            const torusMat = new THREE.MeshPhongMaterial({ 
                color: 0x8b5cf6,
                wireframe: true,
                transparent: true,
                opacity: 0.3,
                emissive: 0x8b5cf6,
                emissiveIntensity: 0.5
            });
            torus = new THREE.Mesh(torusGeo, torusMat);
            torus.position.set(-4, 1, -5);
            scene.add(torus);

            // Icosahedron - Fuchsia
            const icoGeo = new THREE.IcosahedronGeometry(1.2, 1);
            const icoMat = new THREE.MeshPhongMaterial({ 
                color: 0xd946ef,
                wireframe: false,
                transparent: true,
                opacity: 0.5,
                emissive: 0xd946ef,
                emissiveIntensity: 0.4
            });
            sphere = new THREE.Mesh(icoGeo, icoMat);
            sphere.position.set(5, -2, -8);
            scene.add(sphere);

            // Octahedron wireframe - Cyan
            const octaGeo = new THREE.OctahedronGeometry(1.5);
            const octaMat = new THREE.MeshBasicMaterial({ 
                color: 0x22d3ee,
                wireframe: true,
                transparent: true,
                opacity: 0.6
            });
            const octahedron = new THREE.Mesh(octaGeo, octaMat);
            octahedron.position.set(3, 3, -6);
            scene.add(octahedron);
            models.push({ obj: octahedron, speed: 0.003 });
        }

        function loadModels() {
            const loader = new GLTFLoader();
            
            // Load Astronaut model
            loader.load(
                'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/LeePerrySmith/LeePerrySmith.glb',
                (gltf) => {
                    model = gltf.scene;
                    model.scale.set(2, 2, 2);
                    model.position.set(window.innerWidth < 768 ? 0 : 3, 0, 0);
                    model.rotation.y = -0.5;
                    
                    // Add Sky Blue emissive glow
                    model.traverse((child) => {
                        if (child.isMesh) {
                            child.material.emissive = new THREE.Color(0x0ea5e9);
                            child.material.emissiveIntensity = 0.3;
                            child.material.roughness = 0.2;
                            child.material.metalness = 0.8;
                        }
                    });
                    
                    scene.add(model);
                },
                undefined,
                (error) => {
                    console.log('Model load error, using fallback');
                    // Fallback: Create a custom geometric model
                    createFallbackModel();
                }
            );

            // Add a second different model
            loader.load(
                'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/RobotExpressive/RobotExpressive.glb',
                (gltf) => {
                    const robot = gltf.scene;
                    robot.scale.set(1.5, 1.5, 1.5);
                    robot.position.set(-6, -3, -10);
                    robot.traverse((child) => {
                        if (child.isMesh) {
                            child.material.emissive = new THREE.Color(0xd946ef);
                            child.material.emissiveIntensity = 0.2;
                        }
                    });
                    scene.add(robot);
                    models.push({ obj: robot, speed: 0.001 });
                }
            );
        }

        function createFallbackModel() {
            // Create a complex geometric shape as fallback
            const group = new THREE.Group();
            
            const dodecaGeo = new THREE.DodecahedronGeometry(2);
            const dodecaMat = new THREE.MeshPhongMaterial({
                color: 0x8b5cf6,
                emissive: 0x8b5cf6,
                emissiveIntensity: 0.3,
                wireframe: false,
                transparent: true,
                opacity: 0.8
            });
            const dodeca = new THREE.Mesh(dodecaGeo, dodecaMat);
            group.add(dodeca);

            const edges = new THREE.EdgesGeometry(dodecaGeo);
            const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xec4899 }));
            group.add(line);

            group.position.set(window.innerWidth < 768 ? 0 : 3, 0, 0);
            scene.add(group);
            model = group;
        }

        // Mouse Interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) - 0.5;
            mouseY = (e.clientY / window.innerHeight) - 0.5;
        });

        // Scroll-based animations
        function observeElements() {
            const fadeElements = document.querySelectorAll('.fade-in');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, { threshold: 0.1 });

            fadeElements.forEach(el => observer.observe(el));
        }

        function animate() {
            requestAnimationFrame(animate);

            const time = Date.now() * 0.001;

            // Smooth mouse follow
            targetX += (mouseX - targetX) * 0.05;
            targetY += (mouseY - targetY) * 0.05;

            // Animate main model
            if (model) {
                model.rotation.y += 0.003;
                model.rotation.x = targetY * 0.3;
                model.position.y = Math.sin(time * 0.5) * 0.3;
            }

            // Animate torus
            if (torus) {
                torus.rotation.x += 0.01;
                torus.rotation.y += 0.005;
                torus.position.y = Math.sin(time * 0.8) * 0.5 + 1;
            }

            // Animate sphere
            if (sphere) {
                sphere.rotation.y += 0.008;
                sphere.rotation.z += 0.004;
                sphere.position.y = Math.cos(time * 0.6) * 0.4 - 2;
            }

            // Animate all registered models
            models.forEach(item => {
                if (item.obj.type === 'Points') {
                    item.obj.rotation.y += item.speed;
                    item.obj.rotation.x += item.speed * 0.5;
                } else {
                    item.obj.rotation.y += item.speed;
                }
            });

            // Camera subtle movement
            camera.position.x += (targetX * 2 - camera.position.x) * 0.02;
            camera.position.y += (-(targetY * 2) + 2 - camera.position.y) * 0.02;

            renderer.render(scene, camera);
        }

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);

            // Adjust model position on resize
            if (model && window.innerWidth < 768) {
                model.position.x = 0;
                model.scale.set(1.5, 1.5, 1.5);
            } else if (model) {
                model.position.x = 3;
                model.scale.set(2, 2, 2);
            }
        });

        init();