// MUSIC TOGGLE
// Nothing is downloaded until the visitor turns sound on: the <audio>
// element has preload="none" and its file path lives in data-src.

const musicBtn = document.querySelector('.sound-settings');
const music = document.querySelector('.player');

function toggleMusic() {
    const soundIcon = musicBtn.querySelector('i');
    const turningOn = music.paused || music.muted;

    if (turningOn) {
        if (!music.getAttribute('src')) {
            music.src = music.dataset.src;
        }
        music.muted = false;
        music.play().catch(function () {});
        musicBtn.classList.remove('muted');
        musicBtn.setAttribute('aria-pressed', 'true');
        musicBtn.setAttribute('aria-label', 'Turn background music off');
        soundIcon.classList.replace('fa-volume-mute', 'fa-volume-up');
    } else {
        music.pause();
        musicBtn.classList.add('muted');
        musicBtn.setAttribute('aria-pressed', 'false');
        musicBtn.setAttribute('aria-label', 'Turn background music on');
        soundIcon.classList.replace('fa-volume-up', 'fa-volume-mute');
    }
}

musicBtn.addEventListener('click', toggleMusic);
musicBtn.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMusic();
    }
});
