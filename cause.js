 // Reasons database
 const reasons = [
    { 
        text: "Because, sweetheart, I don't think you realise how much you mean to me. Your smile is my favourite thing in this entire world. No matter how difficult my day has been, just one look at you makes everything feel right again. I could be having the worst day imaginable, but seeing you smile reminds me how lucky I am to have you. If I could ask for one thing every day, it would be to keep seeing that beautiful smile and to be the reason behind it. I love you more than words could ever explain. 💖", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "Because you're my Pandaaa, my favourite little bundle of softness, warmth and happiness. All cuddly, adorable and impossible not to fall in love with. I just want to hug you tight, spoil you with kisses and remind you every single day how incredibly precious you are to me. You're my favourite panda, my favourite person and my favourite place to call home. 🐼", 
        emoji: "💗",
        gif: "gif2.gif"
    },
    { 
        text: "Because you're my best friend before anything else, sweetheart. You're the first person I want to run to with every little thing, whether it's the silliest thought, the biggest achievement, a random story or something weighing heavily on my heart. I want to share every laugh, every worry, every crazy dream and every little detail of my day with you. I never want to feel like I have to keep anything from you because you're the person I feel most comfortable being myself with. I don't just want to love you; I want to be your favourite person, your safe place and your partner in every little adventure life brings our way. 🤞", 
        emoji: "💕",
        gif: "gif1.gif"
    },
    { 
        text: "Because you just get me, Darling. Sometimes I don't even have to say anything, and you somehow know what's going on in my head. With you, I never have to pretend to be someone I'm not or think twice before saying what's on my mind. I can be my silly, weird, emotional self, and you love me just the way I am. There's something so special about being able to be completely myself with you, and I wouldn't trade that feeling for anything. ✨", 
        emoji: "💫",
        gif: "gif1.gif"
    },
    { 
        text: "Because you make even the most ordinary days feel special, Darling. It doesn't matter what we're doing or where we are; as long as I'm with you, everything just feels better. Even the simplest moments become my favourite memories, and being around you gives me a kind of happiness and comfort I can't really explain. There's something about you that makes me feel at home, and honestly, I wouldn't want to be anywhere else. 🏡", 
        emoji: "💖",
        gif: "gif2.gif"
    },
    { 
        text: "Because you always make me feel like I can do more and be better, and having you by my side gives me so much strength. I love how you encourage me, stand by me and bring out the best in me without even realising it. I know I still have so much to learn and achieve, but having you beside me makes the journey so much more beautiful. I hope I can make you just as proud and always be someone you can count on. 💪", 
        emoji: "🌟",
        gif: "gif1.gif"
    },
    { 
        text: "Because, Wifeyy, one of my biggest dreams is to wake up next to you every morning, pull you closer, give you a little kiss and start every day knowing that I get to spend my life with you. I want all the little things with you, the sleepy morning cuddles, silly conversations, random adventures and even the occasional arguments over absolutely nothing. 🙈 I don't just dream of marrying you; I dream of building a beautiful life with you, growing together and choosing each other every single day. You're the person I want beside me through it all. My today, my tomorrow, my future wife and my forever. I can't wait to call you mine for a lifetime. 💍", 
        emoji: "💍",
        gif: "gif2.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';
    
    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;
    
    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Friendship Memory">`;
    
    card.appendChild(text);
    card.appendChild(gifOverlay);
    
    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        reasonsContainer.appendChild(card);
        
        // Update counter
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;
        
        currentReasonIndex++;

        // Check if we should transform the button
        if (currentReasonIndex === reasons.length) {
            // Reveal the "future wife" ending
            gsap.to('.teddy-hug', { scale: 1, duration: 1, delay: 0.6, ease: "elastic.out(1, 0.5)" });
            gsap.to('.ending-text', { opacity: 1, y: 0, duration: 1, delay: 1.2 });

            gsap.to(shuffleButton, {
                scale: 1.1,
                duration: 0.5,
                ease: "elastic.out",
                onComplete: () => {
                    shuffleButton.textContent = "Enter Our Storylane 💫";
                    shuffleButton.classList.add('story-mode');
                    shuffleButton.addEventListener('click', () => {
                        gsap.to('body', {
                            opacity: 0,
                            duration: 1,
                            onComplete: () => {
                                window.location.href = 'last.html'; // Replace with the actual URL of the next page
                            }
                        });
                    });
                }
            });
        }

        // Create floating elements
        createFloatingElement();
        
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    } else {
        // Handle navigation to new page or section
        window.location.href = "#storylane";
        // Or trigger your next page functionality
    }
}

// Initialize button click
shuffleButton.addEventListener('click', () => {
    gsap.to(shuffleButton, {
        scale: 0.9,
        duration: 0.1,
        yoyo: true,
        repeat: 1
    });
    displayNewReason();
});

// Floating elements function (same as before)
function createFloatingElement() {
    const elements = ['⭐', '✨', '🌟', '💫', '🌙'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor (same as before)
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);