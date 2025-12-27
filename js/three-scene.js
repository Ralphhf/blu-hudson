/**
 * BLU ON THE HUDSON - Three.js Scene Module
 * Water reflections, city lights, and Manhattan skyline atmosphere
 */

class HeroScene {
    constructor(container) {
        this.container = container;
        this.width = container.offsetWidth;
        this.height = container.offsetHeight;
        
        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };
        
        this.clock = new THREE.Clock();
        this.particles = [];
        this.cityLights = [];
        
        this.init();
    }
    
    init() {
        this.createScene();
        this.createCamera();
        this.createRenderer();
        this.createLights();
        this.createWater();
        this.createSkyline();
        this.createParticles();
        this.createCityLights();
        this.bindEvents();
        this.animate();
    }
    
    createScene() {
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x0a1420, 0.05);
    }
    
    createCamera() {
        this.camera = new THREE.PerspectiveCamera(60, this.width / this.height, 0.1, 1000);
        this.camera.position.set(0, 2, 8);
        this.camera.lookAt(0, 0, 0);
    }
    
    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
        
        this.renderer.setSize(this.width, this.height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x0a1420, 1);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;
        
        this.container.appendChild(this.renderer.domElement);
    }
    
    createLights() {
        // Ambient light - deep blue night
        this.ambientLight = new THREE.AmbientLight(0x1a3050, 0.4);
        this.scene.add(this.ambientLight);
        
        // Moon light (cool white from above)
        this.moonLight = new THREE.DirectionalLight(0xc0d0e0, 0.3);
        this.moonLight.position.set(5, 10, 5);
        this.scene.add(this.moonLight);
        
        // City glow (warm golden)
        this.cityGlow = new THREE.PointLight(0xc9a962, 1.5, 20);
        this.cityGlow.position.set(0, 3, -5);
        this.scene.add(this.cityGlow);
        
        // Water reflection light (blue)
        this.waterLight = new THREE.PointLight(0x1e5a8a, 1, 15);
        this.waterLight.position.set(0, -2, 3);
        this.scene.add(this.waterLight);
    }
    
    createWater() {
        // Create water plane with custom shader
        const waterGeometry = new THREE.PlaneGeometry(50, 30, 100, 60);
        
        this.waterMaterial = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uColorDeep: { value: new THREE.Color(0x0a1420) },
                uColorShallow: { value: new THREE.Color(0x1e5a8a) },
                uColorHighlight: { value: new THREE.Color(0xc9a962) }
            },
            vertexShader: `
                uniform float uTime;
                varying vec2 vUv;
                varying float vElevation;
                
                void main() {
                    vUv = uv;
                    vec3 pos = position;
                    
                    // Multiple wave layers for realistic water
                    float wave1 = sin(pos.x * 0.5 + uTime * 0.5) * 0.15;
                    float wave2 = sin(pos.x * 1.0 + pos.y * 0.5 + uTime * 0.8) * 0.1;
                    float wave3 = sin(pos.x * 2.0 + uTime * 1.2) * 0.05;
                    float wave4 = cos(pos.y * 0.8 + uTime * 0.6) * 0.08;
                    
                    pos.z = wave1 + wave2 + wave3 + wave4;
                    vElevation = pos.z;
                    
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uColorDeep;
                uniform vec3 uColorShallow;
                uniform vec3 uColorHighlight;
                uniform float uTime;
                varying vec2 vUv;
                varying float vElevation;
                
                void main() {
                    // Base water color
                    vec3 color = mix(uColorDeep, uColorShallow, vUv.y * 0.5);
                    
                    // Add highlights on wave peaks
                    float highlight = smoothstep(0.1, 0.3, vElevation);
                    color = mix(color, uColorHighlight, highlight * 0.3);
                    
                    // Add shimmer
                    float shimmer = sin(vUv.x * 50.0 + uTime * 2.0) * sin(vUv.y * 30.0 + uTime * 1.5);
                    shimmer = smoothstep(0.8, 1.0, shimmer) * 0.2;
                    color += vec3(shimmer) * uColorHighlight;
                    
                    // Fade at edges
                    float fade = smoothstep(0.0, 0.3, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
                    
                    gl_FragColor = vec4(color, fade * 0.9);
                }
            `,
            transparent: true,
            side: THREE.DoubleSide
        });
        
        this.water = new THREE.Mesh(waterGeometry, this.waterMaterial);
        this.water.rotation.x = -Math.PI / 2;
        this.water.position.y = -1;
        this.water.position.z = -5;
        this.scene.add(this.water);
    }
    
    createSkyline() {
        // Create abstract Manhattan skyline silhouette
        const skylineGroup = new THREE.Group();
        
        // Building parameters
        const buildings = [
            { x: -8, width: 0.8, height: 4, depth: 0.5 },
            { x: -6.5, width: 1.2, height: 6, depth: 0.6 },
            { x: -5, width: 0.6, height: 3.5, depth: 0.4 },
            { x: -4, width: 1.5, height: 8, depth: 0.7 },
            { x: -2.5, width: 0.9, height: 5, depth: 0.5 },
            { x: -1, width: 1.8, height: 10, depth: 0.8 }, // Empire State-ish
            { x: 1, width: 1.2, height: 7, depth: 0.6 },
            { x: 2.5, width: 0.7, height: 4.5, depth: 0.4 },
            { x: 4, width: 1.4, height: 9, depth: 0.7 },
            { x: 5.5, width: 0.8, height: 5.5, depth: 0.5 },
            { x: 7, width: 1.1, height: 6.5, depth: 0.6 },
            { x: 8.5, width: 0.6, height: 3, depth: 0.4 },
        ];
        
        buildings.forEach(b => {
            const geometry = new THREE.BoxGeometry(b.width, b.height, b.depth);
            const material = new THREE.MeshStandardMaterial({
                color: 0x0d1825,
                metalness: 0.8,
                roughness: 0.4,
                emissive: 0x1a3050,
                emissiveIntensity: 0.1
            });
            
            const building = new THREE.Mesh(geometry, material);
            building.position.set(b.x, b.height / 2 - 1, -15);
            skylineGroup.add(building);
            
            // Add window lights
            this.addWindowLights(building, b);
        });
        
        this.skyline = skylineGroup;
        this.scene.add(this.skyline);
    }
    
    addWindowLights(building, params) {
        const windowGeometry = new THREE.PlaneGeometry(0.08, 0.08);
        const windowMaterial = new THREE.MeshBasicMaterial({
            color: 0xffeedd,
            transparent: true,
            opacity: 0.8
        });
        
        const rows = Math.floor(params.height * 2);
        const cols = Math.floor(params.width * 3);
        
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                if (Math.random() > 0.4) { // 60% of windows lit
                    const window = new THREE.Mesh(windowGeometry, windowMaterial.clone());
                    
                    window.position.x = (col - cols / 2) * 0.2 + 0.1;
                    window.position.y = (row - rows / 2) * 0.3;
                    window.position.z = params.depth / 2 + 0.01;
                    
                    // Randomize window color slightly
                    const warmth = Math.random();
                    window.material.color.setHex(
                        warmth > 0.5 ? 0xffeedd : (warmth > 0.25 ? 0xc9a962 : 0xffffff)
                    );
                    window.material.opacity = 0.3 + Math.random() * 0.5;
                    
                    building.add(window);
                }
            }
        }
    }
    
    createParticles() {
        // Create floating particles (like light reflections)
        const particleCount = 300;
        const positions = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);
        const colors = new Float32Array(particleCount * 3);
        
        const colorGold = new THREE.Color(0xc9a962);
        const colorBlue = new THREE.Color(0x1e5a8a);
        const colorWhite = new THREE.Color(0xffffff);
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Distribute particles in viewing area
            positions[i3] = (Math.random() - 0.5) * 25;
            positions[i3 + 1] = Math.random() * 8 - 2;
            positions[i3 + 2] = Math.random() * 15 - 10;
            
            sizes[i] = Math.random() * 3 + 1;
            
            // Random color between gold, blue, and white
            const colorChoice = Math.random();
            const color = colorChoice > 0.6 ? colorGold : (colorChoice > 0.3 ? colorBlue : colorWhite);
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }
        
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 }
            },
            vertexShader: `
                attribute float size;
                attribute vec3 color;
                uniform float uTime;
                varying vec3 vColor;
                varying float vOpacity;
                
                void main() {
                    vColor = color;
                    
                    vec3 pos = position;
                    pos.y += sin(uTime * 0.5 + position.x * 0.5) * 0.2;
                    pos.x += cos(uTime * 0.3 + position.y * 0.3) * 0.1;
                    
                    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                    gl_PointSize = size * (200.0 / -mvPosition.z);
                    gl_Position = projectionMatrix * mvPosition;
                    
                    vOpacity = 0.4 + 0.4 * sin(uTime * 2.0 + position.x + position.y);
                }
            `,
            fragmentShader: `
                varying vec3 vColor;
                varying float vOpacity;
                
                void main() {
                    float dist = length(gl_PointCoord - vec2(0.5));
                    if (dist > 0.5) discard;
                    
                    float alpha = 1.0 - (dist * 2.0);
                    alpha *= vOpacity;
                    
                    gl_FragColor = vec4(vColor, alpha * 0.6);
                }
            `,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexColors: true
        });
        
        this.particleSystem = new THREE.Points(geometry, material);
        this.scene.add(this.particleSystem);
    }
    
    createCityLights() {
        // Floating orbs representing distant city lights
        for (let i = 0; i < 20; i++) {
            const size = 0.05 + Math.random() * 0.1;
            const geometry = new THREE.SphereGeometry(size, 16, 16);
            
            const isGold = Math.random() > 0.5;
            const material = new THREE.MeshBasicMaterial({
                color: isGold ? 0xc9a962 : 0x1e5a8a,
                transparent: true,
                opacity: 0.6
            });
            
            const light = new THREE.Mesh(geometry, material);
            
            light.position.x = (Math.random() - 0.5) * 20;
            light.position.y = Math.random() * 5;
            light.position.z = -10 - Math.random() * 5;
            
            light.userData = {
                originalY: light.position.y,
                speed: 0.5 + Math.random() * 1,
                offset: Math.random() * Math.PI * 2
            };
            
            this.cityLights.push(light);
            this.scene.add(light);
        }
    }
    
    bindEvents() {
        // Mouse movement
        document.addEventListener('mousemove', (e) => {
            this.targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        
        // Resize
        window.addEventListener('resize', () => this.onResize());
    }
    
    onResize() {
        this.width = this.container.offsetWidth;
        this.height = this.container.offsetHeight;
        
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(this.width, this.height);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const time = this.clock.getElapsedTime();
        
        // Smooth mouse following
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;
        
        // Camera subtle movement
        this.camera.position.x = this.mouse.x * 0.5;
        this.camera.position.y = 2 + this.mouse.y * 0.3;
        this.camera.lookAt(0, 0, -5);
        
        // Animate water
        if (this.waterMaterial) {
            this.waterMaterial.uniforms.uTime.value = time;
        }
        
        // Animate particles
        if (this.particleSystem) {
            this.particleSystem.material.uniforms.uTime.value = time;
            this.particleSystem.rotation.y = time * 0.02;
        }
        
        // Animate city lights
        this.cityLights.forEach(light => {
            const data = light.userData;
            light.position.y = data.originalY + Math.sin(time * data.speed + data.offset) * 0.3;
            light.material.opacity = 0.4 + Math.sin(time * data.speed * 2 + data.offset) * 0.2;
        });
        
        // Animate city glow
        this.cityGlow.intensity = 1.5 + Math.sin(time * 0.5) * 0.3;
        
        this.renderer.render(this.scene, this.camera);
    }
    
    destroy() {
        this.renderer.dispose();
        this.container.removeChild(this.renderer.domElement);
    }
}


// Experience Section Scene - Subtle waves
class ExperienceScene {
    constructor(container) {
        this.container = container;
        this.width = container.offsetWidth;
        this.height = container.offsetHeight;
        
        this.clock = new THREE.Clock();
        
        this.init();
    }
    
    init() {
        this.createScene();
        this.createCamera();
        this.createRenderer();
        this.createGeometry();
        this.bindEvents();
        this.animate();
    }
    
    createScene() {
        this.scene = new THREE.Scene();
    }
    
    createCamera() {
        this.camera = new THREE.PerspectiveCamera(75, this.width / this.height, 0.1, 1000);
        this.camera.position.z = 3;
    }
    
    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true
        });
        
        this.renderer.setSize(this.width, this.height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x000000, 0);
        
        this.container.appendChild(this.renderer.domElement);
    }
    
    createGeometry() {
        // Create flowing wave grid
        const geometry = new THREE.PlaneGeometry(12, 12, 60, 60);
        
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uColorBlue: { value: new THREE.Color(0x1e5a8a) },
                uColorGold: { value: new THREE.Color(0xc9a962) }
            },
            vertexShader: `
                uniform float uTime;
                varying vec2 vUv;
                varying float vElevation;
                
                void main() {
                    vUv = uv;
                    
                    vec3 pos = position;
                    
                    float wave1 = sin(pos.x * 1.5 + uTime * 0.8) * 0.15;
                    float wave2 = sin(pos.y * 1.0 + uTime * 0.6) * 0.1;
                    float wave3 = sin((pos.x + pos.y) * 0.8 + uTime * 0.4) * 0.12;
                    
                    pos.z = wave1 + wave2 + wave3;
                    vElevation = pos.z;
                    
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uColorBlue;
                uniform vec3 uColorGold;
                varying vec2 vUv;
                varying float vElevation;
                
                void main() {
                    float mixValue = (vElevation + 0.4) * 0.8;
                    vec3 color = mix(uColorBlue, uColorGold, mixValue);
                    
                    // Grid lines
                    float gridX = step(0.97, fract(vUv.x * 40.0));
                    float gridY = step(0.97, fract(vUv.y * 40.0));
                    float grid = gridX + gridY;
                    
                    float alpha = grid * 0.25 + 0.03;
                    
                    gl_FragColor = vec4(color, alpha);
                }
            `,
            transparent: true,
            side: THREE.DoubleSide,
            depthWrite: false
        });
        
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.rotation.x = -Math.PI * 0.6;
        this.mesh.position.y = -1.5;
        this.scene.add(this.mesh);
    }
    
    bindEvents() {
        window.addEventListener('resize', () => this.onResize());
    }
    
    onResize() {
        this.width = this.container.offsetWidth;
        this.height = this.container.offsetHeight;
        
        this.camera.aspect = this.width / this.height;
        this.camera.updateProjectionMatrix();
        
        this.renderer.setSize(this.width, this.height);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const time = this.clock.getElapsedTime();
        
        if (this.mesh) {
            this.mesh.material.uniforms.uTime.value = time;
        }
        
        this.renderer.render(this.scene, this.camera);
    }
    
    destroy() {
        this.renderer.dispose();
        this.container.removeChild(this.renderer.domElement);
    }
}

// Export
window.HeroScene = HeroScene;
window.ExperienceScene = ExperienceScene;
