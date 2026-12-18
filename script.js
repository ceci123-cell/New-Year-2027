const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let w, h;
let particles = [];
let rockets = [];

const colors = [
    "#00ff66",
    "#00ffff",
    "#8a2be2",
    "#ff00ff",
    "#ff3366",
    "#ffff00",
    "#ff9900"
];

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        this.dx = Math.cos(angle) * speed;
        this.dy = Math.sin(angle) * speed;

        this.alpha = 1;
        this.size = Math.random() * 3 + 1;
        this.gravity = 0.04;
    }

    update() {
        this.x += this.dx;
        this.y += this.dy;
        this.dy += this.gravity;
        this.dx *= 0.99;
        this.dy *= 0.99;
        this.alpha -= 0.012;
    }

    draw() {
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

class Rocket {
    constructor(x, targetY) {
        this.x = x;
        this.y = h;
        this.targetY = targetY;
        this.speed = Math.random() * 3 + 5;
        this.color = colors[
            Math.floor(Math.random() * colors.length)
        ];
    }

    update() {
        this.y -= this.speed;

        if (this.y <= this.targetY) {
            this.explode();
            return false;
        }

        return true;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    explode() {
        for (let i = 0; i < 100; i++) {
            particles.push(
                new Particle(this.x, this.y, this.color)
            );
        }
    }
}

function launchFirework() {
    const x = Math.random() * w;
    const targetY = Math.random() * (h * 0.55) + 50;

    rockets.push(new Rocket(x, targetY));
}

function animate() {
    requestAnimationFrame(animate);

    ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
    ctx.fillRect(0, 0, w, h);

    rockets = rockets.filter(rocket => {
        rocket.draw();
        return rocket.update();
    });

    particles = particles.filter(particle => {
        particle.update();
        particle.draw();
        return particle.alpha > 0;
    });
}

setInterval(launchFirework, 500);

for (let i = 0; i < 5; i++) {
    setTimeout(launchFirework, i * 300);
}

animate();