// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Typing effect for greeting
const greetingText = "To the most beautiful girl in the world, my best friend and my future wife... today is all about YOU! 💖";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 70);
    }
}

// Rotating nicknames under the title
const nicknames = [
    'Sweetheart 💗', 'Pandaaa 🐼', 'Cutiepie 🥰', 'Wifeyy 💍', 'Best Friend 🤞',
    'Darling 💕', 'Baby 😘', 'Princess 👑', 'Jaan ❤️', 'Future Wife 💍', 'Everything ✨'
];
const nicknameWord = document.querySelector('.nickname-word');
let nicknameIndex = 0;

function rotateNickname() {
    gsap.to(nicknameWord, {
        opacity: 0,
        y: -10,
        duration: 0.4,
        onComplete: () => {
            nicknameIndex = (nicknameIndex + 1) % nicknames.length;
            nicknameWord.textContent = nicknames[nicknameIndex];
            gsap.fromTo(nicknameWord, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 });
        }
    });
}

// Create floating elements
const floatingElements = ['⭐', '✨', '🌙', '💫', '💖'];
function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = Math.random() * 100 + 'vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Title animation
    gsap.to('h1', {
        opacity: 1,
        duration: 1,
        y: 20,
        ease: "bounce.out"
    });

    // Button animation
    gsap.to('.cta-button', {
        opacity: 1,
        duration: 1,
        y: -20,
        ease: "back.out"
    });

    // Nickname line
    nicknameWord.textContent = nicknames[0];
    gsap.to('.nickname', { opacity: 1, duration: 1, delay: 0.6 });
    setInterval(rotateNickname, 2200);

    // Start typing effect
    typeGreeting();

    // Create floating elements periodically
    setInterval(createFloating, 1000);
});

// Hover effects
       // Hover effects
       document.querySelectorAll('.cta-button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            gsap.to(button, {
                scale: 1.1,
                duration: 0.3
            });
        });

        button.addEventListener('mouseleave', () => {
            gsap.to(button, {
                scale: 1,
                duration: 0.3
            });
        });

        // Smooth page transition on click
        button.addEventListener('click', () => {
            gsap.to('body', {
                opacity: 0,
                duration: 1,
                onComplete: () => {
                    window.location.href = 'cause.html'; // Replace with the actual URL of the next page
                }
            });
        });
    });