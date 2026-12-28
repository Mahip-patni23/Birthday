// ========== Shared Background Music Controller ==========
// Maintains playback position across page navigations using localStorage
(function() {
    const STORAGE_KEY = 'birthdayMusicState';
    
    // Create audio element if not exists
    let music = document.getElementById('bgMusic');
    if (!music) {
        music = document.createElement('audio');
        music.id = 'bgMusic';
        music.loop = true;
        music.innerHTML = '<source src="Cinnamon Girl - Lana Del Rey - US-UK.mp3" type="audio/mpeg">';
        document.body.appendChild(music);
    }
    
    // Create toggle button if not exists
    let toggleBtn = document.getElementById('musicToggleBtn');
    if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.id = 'musicToggleBtn';
        toggleBtn.className = 'music-toggle-btn';
        toggleBtn.title = 'Toggle Music';
        toggleBtn.textContent = '🔇';
        document.body.appendChild(toggleBtn);
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .music-toggle-btn {
                position: fixed;
                top: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                border: none;
                background: linear-gradient(45deg, #ff69b4, #da70d6);
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                z-index: 10000;
                box-shadow: 0 4px 15px rgba(255, 105, 180, 0.5);
                transition: all 0.3s ease;
                animation: musicPulse 2s infinite;
            }
            
            .music-toggle-btn:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 20px rgba(255, 105, 180, 0.7);
            }
            
            .music-toggle-btn.paused {
                animation: none;
                opacity: 0.7;
            }
            
            @keyframes musicPulse {
                0%, 100% { box-shadow: 0 4px 15px rgba(255, 105, 180, 0.5); }
                50% { box-shadow: 0 4px 25px rgba(255, 105, 180, 0.8); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Get saved state
    function getSavedState() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : { playing: true, time: 0 };
        } catch (e) {
            return { playing: true, time: 0 };
        }
    }
    
    // Save current state
    function saveState() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({
                playing: !music.paused,
                time: music.currentTime
            }));
        } catch (e) {}
    }
    
    // Save state periodically and before leaving
    setInterval(saveState, 500);
    window.addEventListener('beforeunload', saveState);
    window.addEventListener('pagehide', saveState);
    
    // Update button appearance
    function updateButton(isPlaying) {
        toggleBtn.textContent = isPlaying ? '🎵' : '🔇';
        toggleBtn.classList.toggle('paused', !isPlaying);
    }
    
    // Restore and play
    function restoreAndPlay() {
        const state = getSavedState();
        music.volume = 0.5;
        music.currentTime = state.time || 0;
        
        if (state.playing) {
            const playPromise = music.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    updateButton(true);
                }).catch(() => {
                    updateButton(false);
                });
            }
        } else {
            updateButton(false);
        }
    }
    
    // Toggle music on button click
    toggleBtn.addEventListener('click', () => {
        if (music.paused) {
            music.play();
            updateButton(true);
        } else {
            music.pause();
            updateButton(false);
        }
        saveState();
    });
    
    // Restore on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', restoreAndPlay);
    } else {
        restoreAndPlay();
    }
    
    // Also try on first user interaction (for browsers that block autoplay)
    document.addEventListener('click', function firstClick(e) {
        // Ignore if clicking the toggle button (it handles itself)
        if (e.target === toggleBtn) return;
        
        const state = getSavedState();
        if (music.paused && state.playing) {
            music.play();
            updateButton(true);
        }
        document.removeEventListener('click', firstClick);
    }, { once: true });
})();
