window.addEventListener('load', function() {
    const audio = document.getElementById('ultah-music');
    audio.play().catch(e => {
        console.log('Autoplay blocked by browser. Please allow autoplay for this site or click to play music.');
    });
});

function blowCandles() {
    // Hide flames
    const flames = document.querySelectorAll('.flame');
    flames.forEach(flame => {
        flame.style.display = 'none';
    });

    // Play music
    const audio = document.getElementById('birthday-music');
    audio.play().catch(e => {
        console.log('Error playing music:', e);
    });

    // Show confetti
    startConfetti();

    // Disable button after blowing candles
    const button = document.querySelector('.blow-candles');
    button.disabled = true;
    button.textContent = "Lilin Sudah Ditiup!";
}

function startConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.backgroundColor = colors[i % colors.length];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = (Math.random() * 3) + 's';
        confettiContainer.appendChild(confetti);

        // Remove confetti after animation
        confetti.addEventListener('animationend', () => {
            confetti.remove();
        });
    }
}


