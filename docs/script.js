document.addEventListener('DOMContentLoaded', function () {
    // 1. Initialize Canvas Stars Background
    const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');

    let width, height, stars;

    function initCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        stars = [];
        const numStars = 200; // Number of stars
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1.5,
                opacity: Math.random(),
                speed: (Math.random() * 0.02) + 0.005
            });
        }
    }

    function animateStars() {
        ctx.clearRect(0, 0, width, height);

        for (let star of stars) {
            star.opacity += star.speed;
            if (star.opacity > 1 || star.opacity < 0) {
                star.speed = -star.speed; // Twinkle effect
            }

            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.opacity)})`;
            ctx.fill();

            // Subtle movement
            star.x -= 0.1;
            if (star.x < 0) {
                star.x = width;
            }
        }

        requestAnimationFrame(animateStars);
    }

    window.addEventListener('resize', initCanvas);
    initCanvas();
    animateStars();

    // 2. Initialize Page Flip
    const bookEl = document.getElementById('book');

    // Create PageFlip instance
    const pageFlip = new St.PageFlip(bookEl, {
        width: 400, // base page width
        height: 600, // base page height
        size: "fixed", // or 'stretch' for responsiveness
        minWidth: 300,
        maxWidth: 500,
        minHeight: 400,
        maxHeight: 700,
        drawShadow: true, // Show page shadow
        showCover: true,
        mobileScrollSupport: false,
        maxShadowOpacity: 0.5,
    });

    // Load pages from DOM
    pageFlip.loadFromHTML(document.querySelectorAll('.page'));
});
