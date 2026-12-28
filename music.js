// ========== Shared Background Music Controller ==========
// Optimized for iPhone and mobile devices
(function() {
    const STORAGE_KEY = 'birthdayMusicState';
    const SYNC_INTERVAL = 200;
    
    // Detect iOS
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || 
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    
    // Create audio element
    let music = document.getElementById('bgMusic');
    if (!music) {
        music = document.createElement('audio');
        music.id = 'bgMusic';
        music.loop = true;
        music.preload = 'auto';
        music.playsInline = true;
        music.setAttribute('playsinline', '');
        music.setAttribute('webkit-playsinline', '');
        music.src = 'Cinnamon Girl - Lana Del Rey - US-UK.mp3';
        document.body.appendChild(music);
    }
    
    // Create toggle button
    let toggleBtn = document.getElementById('musicToggleBtn');
    if (!toggleBtn) {
        toggleBtn = document.createElement('button');
        toggleBtn.id = 'musicToggleBtn';
        toggleBtn.className = 'music-toggle-btn';
        toggleBtn.title = 'Toggle Music';
        toggleBtn.textContent = '🎵';
        document.body.appendChild(toggleBtn);
        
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
                -webkit-tap-highlight-color: transparent;
                touch-action: manipulation;
            }
            
            .music-toggle-btn:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 20px rgba(255, 105, 180, 0.7);
            }
            
            .music-toggle-btn.paused {
                animation: none;
                opacity: 0.7;
            }
            
            .music-toggle-btn.needs-tap {
                animation: needsTap 1s ease-in-out infinite;
            }
            
            @keyframes musicPulse {
                0%, 100% { box-shadow: 0 4px 15px rgba(255, 105, 180, 0.5); }
                50% { box-shadow: 0 4px 25px rgba(255, 105, 180, 0.8); }
            }
            
            @keyframes needsTap {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.15); }
            }
        `;
        document.head.appendChild(style);
    }
    
    // State management with timestamp for sync across pages
    function getSavedState() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const state = JSON.parse(saved);
                // Calculate current position based on elapsed time
                if (state.playing && state.savedAt && state.duration) {
                    const elapsed = (Date.now() - state.savedAt) / 1000;
                    state.time = (state.time + elapsed) % state.duration;
                }
                return state;
            }
            return { playing: true, time: 0, savedAt: Date.now(), duration: 0 };
        } catch (e) {
            return { playing: true, time: 0, savedAt: Date.now(), duration: 0 };
        }
    }
    
    function saveState() {
        try {
            if (!isNaN(music.currentTime) && music.duration) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify({
                    playing: !music.paused,
                    time: music.currentTime,
                    savedAt: Date.now(),
                    duration: music.duration
                }));
            }
        } catch (e) {}
    }
    
    // Frequent saves for smooth resume
    setInterval(saveState, SYNC_INTERVAL);
    window.addEventListener('beforeunload', saveState);
    window.addEventListener('pagehide', saveState);
    window.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') saveState();
    });
    
    function updateButton(isPlaying) {
        toggleBtn.textContent = isPlaying ? '🎵' : '🔇';
        toggleBtn.classList.toggle('paused', !isPlaying);
        toggleBtn.classList.remove('needs-tap');
    }
    
    let hasInteracted = false;
    let musicStarted = false;
    
    function playMusic() {
        if (musicStarted && !music.paused) return;
        
        const state = getSavedState();
        music.volume = 0.5;
        
        // Set position from saved state
        if (state.time && !isNaN(state.time) && music.duration) {
            const targetTime = state.time % music.duration;
            if (Math.abs(music.currentTime - targetTime) > 1) {
                music.currentTime = targetTime;
            }
        }
        
        const playPromise = music.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                musicStarted = true;
                updateButton(true);
            }).catch(() => {
                // Show indicator that tap is needed (especially for iOS)
                if (isIOS && !hasInteracted) {
                    toggleBtn.classList.add('needs-tap');
                }
            });
        }
    }
    
    // When audio metadata loads, set the correct position
    music.addEventListener('loadedmetadata', () => {
        const state = getSavedState();
        if (state.time && !isNaN(state.time) && music.duration) {
            music.currentTime = state.time % music.duration;
        }
    });
    
    // Toggle button
    toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        hasInteracted = true;
        
        if (music.paused) {
            playMusic();
        } else {
            music.pause();
            updateButton(false);
        }
        saveState();
    });
    
    // Handle any interaction to start music
    function handleInteraction(e) {
        if (e.target === toggleBtn) return;
        hasInteracted = true;
        
        if (music.paused) {
            playMusic();
        }
    }
    
    // Use capturing for better iOS support
    ['click', 'touchstart', 'touchend'].forEach(evt => {
        document.addEventListener(evt, handleInteraction, { once: true, passive: true, capture: true });
    });
    
    // Initial play attempt
    function init() {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
            playMusic();
            
            // On iOS, if music didn't start, show the tap indicator
            setTimeout(() => {
                if (music.paused && isIOS) {
                    toggleBtn.classList.add('needs-tap');
                }
            }, 500);
        }, 100);
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Handle tab visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && hasInteracted) {
            const state = getSavedState();
            if (state.playing && music.paused) {
                playMusic();
            }
        }
    });
    
    // Preload
    music.load();
})();
