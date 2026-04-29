// ==================== CURSOR TRACKING ====================
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0;
let mouseY = 0;
let followerX = 0;
let followerY = 0;

// Track mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update cursor position immediately
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    
    // Create trail effect
    createTrail(mouseX, mouseY);
});

// Animate follower with delay for smooth effect
function animateFollower() {
    // Smooth following effect
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateFollower);
}
animateFollower();

// ==================== CURSOR TRAIL EFFECT ====================
let lastTrailTime = 0;
const trailDelay = 30; // milliseconds between trail particles

function createTrail(x, y) {
    const currentTime = Date.now();
    
    // Throttle trail creation
    if (currentTime - lastTrailTime < trailDelay) return;
    lastTrailTime = currentTime;
    
    const trail = document.createElement('div');
    trail.className = 'trail';
    trail.style.left = x + 'px';
    trail.style.top = y + 'px';
    
    // Random color variations
    const colors = [
        'rgba(255, 255, 255, 0.6)',
        'rgba(102, 126, 234, 0.6)',
        'rgba(118, 75, 162, 0.6)',
        'rgba(240, 147, 251, 0.6)'
    ];
    trail.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    document.body.appendChild(trail);
    
    // Remove trail after animation
    setTimeout(() => {
        trail.remove();
    }, 500);
}

// ==================== CLICK RIPPLE EFFECT ====================
document.addEventListener('click', (e) => {
    createRipple(e.clientX, e.clientY);
    
    // Add click animation to cursor
    document.body.classList.add('cursor-click');
    setTimeout(() => {
        document.body.classList.remove('cursor-click');
    }, 200);
});

function createRipple(x, y) {
    const rippleCount = 3; // Create multiple ripples for burst effect
    
    for (let i = 0; i < rippleCount; i++) {
        setTimeout(() => {
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            document.body.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 800);
        }, i * 100); // Stagger ripple creation
    }
}

// ==================== HOVER EFFECTS ====================
const hoverElements = document.querySelectorAll('.hover-element');

hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
    });
    
    element.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
    });
});

// ==================== MAGNETIC EFFECT ====================
const magneticElements = document.querySelectorAll('.magnetic');

magneticElements.forEach(element => {
    element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        // Apply magnetic pull effect
        const moveX = x * 0.3;
        const moveY = y * 0.3;
        
        element.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
    });
    
    element.addEventListener('mouseleave', () => {
        element.style.transform = 'translate(0, 0) scale(1)';
    });
});

// ==================== COLOR SHIFT ON HOVER ====================
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Random color shift
        const hue = Math.random() * 360;
        this.style.background = `hsla(${hue}, 70%, 60%, 0.2)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.background = 'rgba(255, 255, 255, 0.1)';
    });
});

// ==================== SHAPE TRANSFORMATIONS ====================
const shapes = document.querySelectorAll('.shape');

shapes.forEach(shape => {
    shape.addEventListener('mouseenter', function() {
        const randomColor = `hsla(${Math.random() * 360}, 70%, 60%, 0.4)`;
        
        if (this.classList.contains('circle')) {
            this.style.borderRadius = '20%';
        } else if (this.classList.contains('square')) {
            this.style.borderRadius = '50%';
        }
        
        if (!this.classList.contains('triangle')) {
            this.style.background = randomColor;
        } else {
            this.style.borderBottomColor = randomColor;
        }
    });
    
    shape.addEventListener('mouseleave', function() {
        if (this.classList.contains('circle')) {
            this.style.borderRadius = '50%';
        } else if (this.classList.contains('square')) {
            this.style.borderRadius = '10px';
        }
        
        if (!this.classList.contains('triangle')) {
            this.style.background = 'rgba(255, 255, 255, 0.2)';
        } else {
            this.style.borderBottomColor = 'rgba(255, 255, 255, 0.2)';
        }
    });
});

// ==================== BUTTON EFFECTS ====================
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create burst particles on button click
        for (let i = 0; i < 8; i++) {
            createBurstParticle(e.clientX, e.clientY, i);
        }
    });
});

function createBurstParticle(x, y, index) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '10px';
    particle.style.height = '10px';
    particle.style.borderRadius = '50%';
    particle.style.background = 'white';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    document.body.appendChild(particle);
    
    // Calculate particle direction
    const angle = (index / 8) * Math.PI * 2;
    const velocity = 100;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    // Animate particle
    let posX = x;
    let posY = y;
    let opacity = 1;
    
    const animate = () => {
        posX += vx * 0.02;
        posY += vy * 0.02;
        opacity -= 0.03;
        
        particle.style.left = posX + 'px';
        particle.style.top = posY + 'px';
        particle.style.opacity = opacity;
        
        if (opacity > 0) {
            requestAnimationFrame(animate);
        } else {
            particle.remove();
        }
    };
    
    animate();
}

// ==================== PERFORMANCE OPTIMIZATION ====================
// Limit trail particles in DOM
setInterval(() => {
    const trails = document.querySelectorAll('.trail');
    if (trails.length > 50) {
        // Remove oldest trails
        for (let i = 0; i < 20; i++) {
            if (trails[i]) trails[i].remove();
        }
    }
}, 1000);

console.log('✨ Cursor Magic is ready! Move your mouse and click to see the magic happen!');
