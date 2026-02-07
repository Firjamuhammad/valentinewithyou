// simple_script.js

function openEnvelope() {
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    const envelopeOverlay = document.getElementById('envelope-overlay');
    const container = document.querySelector('.container');
    const bgMusic = document.getElementById('bgMusic');
    
    // Animate envelope
    envelopeWrapper.classList.add('open');
    
    // Attempt to play music
    if (bgMusic) {
        bgMusic.volume = 0.5;
        bgMusic.play().catch(error => {
            console.log("Autoplay prevented by browser, waiting for user interaction");
        });
    }
    
    // Transition to content
    setTimeout(() => {
        envelopeOverlay.style.opacity = '0';
        envelopeOverlay.style.visibility = 'hidden';
        
        container.style.display = 'block';
        setTimeout(() => {
            container.style.opacity = '1';
        }, 50);
        
        // Add falling hearts effect
        createHearts();
    }, 2000);
}

function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const icon = document.querySelector('.music-control i');
    
    if (music.paused) {
        music.play();
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
    } else {
        music.pause();
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
    }
}

function createHearts() {
    const bg = document.querySelector('.bg-animation');
    setInterval(() => {
        const heart = document.createElement('i');
        heart.classList.add('fas', 'fa-heart', 'heart-fall');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4-7s
        heart.style.opacity = Math.random() * 0.5 + 0.3; // 0.3-0.8
        heart.style.fontSize = Math.random() * 1 + 1 + 'rem'; // 1-2rem
        
        bg.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000); // Remove after max animation duration
    }, 300); // Spawn every 300ms
}
