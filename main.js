/**
 * CHAPTER II - ADVANCED CHROMATIC 3D ENGINE & POPUP HANDLERS
 */

// 1. DYNAMIC THREE.JS AMETHYST NEBULA MATRIX
(function initComplexThreeEngine() {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particleCount = 350; // Dense glowing cloud
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 4.5 + 1.2;
        
        positions[i] = Math.cos(angle) * radius;
        positions[i + 1] = (Math.random() - 0.5) * 11;
        positions[i + 2] = Math.sin(angle) * radius;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        size: 0.055,
        color: 0xff758f, // Radiant orchid neon point vectors
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    });

    const nebulaVortex = new THREE.Points(geometry, material);
    scene.add(nebulaVortex);

    camera.position.z = 6.5;

    let mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
    }, { passive: true });

    let scrollYTarget = 0;
    window.addEventListener('scroll', () => {
        scrollYTarget = window.scrollY / window.innerHeight;
    }, { passive: true });

    function renderPipeline() {
        requestAnimationFrame(renderPipeline);
        nebulaVortex.rotation.y += 0.0007;
        nebulaVortex.rotation.x += 0.0003;
        camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 1.4 - camera.position.y) * 0.05;
        nebulaVortex.position.y = scrollYTarget * 1.3;
        renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }, { passive: true });

    renderPipeline();
})();


// 2. ACTIVE ROMANCE VECTOR FLUID ENGINE (HEARTS, SHADED PETALS, GOLD SPARKS)
(function initRomanceEngine() {
    const canvas = document.getElementById('romance-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let particleArray = [];
    const paletteHearts = ['#ff0054', '#ff4d6d', '#ff758f'];
    const palettePetals = ['#ffccd5', '#ffb3c1', '#ffe5ec'];

    function resizeEngineCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeEngineCanvas();
    window.addEventListener('resize', resizeEngineCanvas, { passive: true });

    class LuxuryParticle {
        constructor() { this.spawn(true); }
        spawn(initialSetup = false) {
            this.x = Math.random() * canvas.width;
            this.y = initialSetup ? Math.random() * canvas.height : canvas.height + Math.random() * 100;
            const randomValue = Math.random();
            if (randomValue < 0.38) {
                this.type = 'heart';
                this.color = paletteHearts[Math.floor(Math.random() * paletteHearts.length)];
            } else if (randomValue < 0.82) {
                this.type = 'petal';
                this.color = palettePetals[Math.floor(Math.random() * palettePetals.length)];
            } else {
                this.type = 'spark';
                this.color = '#e5b842'; // Golden glittering particles
            }
            this.size = Math.random() * 13 + 9;
            this.speedY = Math.random() * 0.7 + 0.35;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.65 + 0.25;
            this.wobble = Math.random() * Math.PI * 2;
            this.wobbleSpeed = Math.random() * 0.014 + 0.007;
        }
        update() {
            this.y -= this.speedY;
            this.wobble += this.wobbleSpeed;
            this.x += Math.sin(this.wobble) * 0.45 + this.speedX;
            if (this.y < 80) this.opacity -= 0.007;
            if (this.y < -40 || this.opacity <= 0) this.spawn(false);
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            if (this.type === 'heart') {
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 18;
                ctx.shadowColor = this.color;
                ctx.beginPath();
                const topY = this.y - this.size / 2;
                ctx.moveTo(this.x, this.y);
                ctx.bezierCurveTo(this.x - this.size / 2, topY, this.x - this.size, this.y - this.size / 3, this.x - this.size, this.y);
                ctx.bezierCurveTo(this.x - this.size, this.y + this.size / 2, this.x - this.size / 3, this.y + this.size * 0.8, this.x, this.y + this.size);
                ctx.bezierCurveTo(this.x + this.size / 3, this.y + this.size * 0.8, this.x + this.size, this.y + this.size / 2, this.x + this.size, this.y);
                ctx.bezierCurveTo(this.x + this.size, this.y - this.size / 3, this.x + this.size / 2, topY, this.x, this.y - this.size / 2);
                ctx.fill();
            } else if (this.type === 'petal') {
                ctx.translate(this.x, this.y);
                ctx.rotate(this.wobble * 2.5);
                let gradient = ctx.createLinearGradient(-this.size/2, -this.size/2, this.size/2, this.size/2);
                gradient.addColorStop(0, '#ffffff');
                gradient.addColorStop(0.4, this.color);
                gradient.addColorStop(1, '#c54960');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.ellipse(0, 0, this.size * 0.65, this.size * 0.38, 0, 0, 2 * Math.PI);
                ctx.fill();
            } else if (this.type === 'spark') {
                ctx.fillStyle = this.color;
                ctx.shadowBlur = 14;
                ctx.shadowColor = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, Math.random() * 2 + 0.9, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    const totalParticleVolume = 70;
    for (let i = 0; i < totalParticleVolume; i++) { particleArray.push(new LuxuryParticle()); }

    function productionRenderLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particleArray.length; i++) {
            particleArray[i].update();
            particleArray[i].draw();
        }
        requestAnimationFrame(productionRenderLoop);
    }
    productionRenderLoop();
})();


// 3. ENVELOPE MODAL POPUP ENGINE
window.openLetter = function(letterId) {
    const targetData = document.getElementById(`data-${letterId}`);
    const modalBody = document.getElementById('modal-letter-body');
    const modalOverlay = document.getElementById('letter-modal');
    
    if (targetData && modalBody && modalOverlay) {
        modalBody.innerHTML = targetData.innerHTML;
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Locks scrolling behind popup
    }
};

window.closeLetter = function() {
    const modalOverlay = document.getElementById('letter-modal');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restores scrolling
    }
};