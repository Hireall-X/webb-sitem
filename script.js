function baslat() {
    // Müziği oynat
    const audio = document.getElementById("myAudio");
    audio.play().catch(e => console.log("Müzik için etkileşim gerekiyor."));

    // Overlay'i kaldır
    const overlay = document.getElementById('overlay');
    overlay.style.opacity = '0';
    
    setTimeout(() => {
        overlay.style.display = 'none';
        
        // İçeriği göster
        const content = document.getElementById('main-content');
        content.classList.remove('hidden');
        content.style.opacity = '1';

        // Konfeti fırtınası
        kutlamaYap();
    }, 1000);
}

function kutlamaYap() {
    var end = Date.now() + (5 * 1000);
    var colors = ['#ffd700', '#ffffff', '#c0c0c0'];

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: colors
        });
        confetti({
            particleCount: 3,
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