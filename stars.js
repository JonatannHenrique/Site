
const starsConfig = {
    count: 150,
    minSize: 1,
    maxSize: 3,
    minOpacity: 0.3,
    maxOpacity: 1,
    twinkleSpeed: 0.005
};


function initStars(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    const stars = [];


    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    

    function createStar() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * (starsConfig.maxSize - starsConfig.minSize) + starsConfig.minSize,
            opacity: Math.random(),
            increasing: Math.random() > 0.5,
            twinkleSpeed: Math.random() * starsConfig.twinkleSpeed
        };
    }


    function initializeStars() {
        for (let i = 0; i < starsConfig.count; i++) {
            stars.push(createStar());
        }
    }

    function drawStar(star) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();
    }


    function updateStarTwinkle(star) {
        if (star.increasing) {
            star.opacity += star.twinkleSpeed;
            if (star.opacity >= starsConfig.maxOpacity) {
                star.increasing = false;
            }
        } else {
            star.opacity -= star.twinkleSpeed;
            if (star.opacity <= starsConfig.minOpacity) {
                star.increasing = true;
            }
        }
    }


    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(star => {
            updateStarTwinkle(star);
            drawStar(star);
        });
        
        requestAnimationFrame(animate);
    }

o
    resize();
    window.addEventListener('resize', resize);
    initializeStars();
    animate();
}


document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        initStars('bg-canvas');
    }
});