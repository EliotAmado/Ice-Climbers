document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const questionSection = document.getElementById('question-section');
    const celebrationSection = document.getElementById('celebration-section');
    
    // Config
    const MOVE_DISTANCE = 100; // Minimum distance to move

    // Move the 'No' button randomly
    const moveButton = () => {
        // Move to body to ensure fixed position works relative to viewport
        if (noBtn.parentNode !== document.body) {
            document.body.appendChild(noBtn);
        }

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const btnRect = noBtn.getBoundingClientRect();
        
        // Calculate safe area (keep button fully visible)
        // We'll use fixed position to move it anywhere on screen
        noBtn.style.position = 'fixed';
        
        // Generate random position within viewport with padding
        const padding = 20;
        const maxLeft = viewportWidth - btnRect.width - padding;
        const maxTop = viewportHeight - btnRect.height - padding;
        
        const newLeft = Math.max(padding, Math.random() * maxLeft);
        const newTop = Math.max(padding, Math.random() * maxTop);
        
        noBtn.style.left = `${newLeft}px`;
        noBtn.style.top = `${newTop}px`;
    };

    // Run away on hover (desktop)
    noBtn.addEventListener('mouseenter', moveButton);
    
    // Run away on touch (mobile) - preventing default click
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click
        moveButton();
    });
    
    // Fallback click handler just in case
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveButton();
    });

    // Handle 'Yes' button click
    yesBtn.addEventListener('click', () => {
        // Remove the No button from body if it was moved there
        if (noBtn.parentNode === document.body) {
            noBtn.remove();
        }

        // Hide question, show celebration
        questionSection.classList.add('hidden');
        celebrationSection.classList.remove('hidden');
        
        // Trigger confetti
        triggerConfetti();
        
        // Trigger confetti bursts periodically
        const interval = setInterval(() => {
            triggerConfetti();
        }, 2000);
        
        // Stop after 10 seconds
        setTimeout(() => clearInterval(interval), 10000);
    });

    function triggerConfetti() {
        // Simple burst
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff5e6c', '#ff8fa3', '#ffffff']
        });

        // Heart shapes if supported (custom shape support varies, sticking to colors for reliability)
        // But let's try a fancier burst
        var end = Date.now() + 1000;

        // go Buckeyes!
        var colors = ['#ff5e6c', '#ffffff'];

        (function frame() {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});