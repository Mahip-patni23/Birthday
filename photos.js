/*
  ============================================================
   HOW TO ADD YOUR PHOTOS
  ============================================================
   1. Copy your photos into the "photos" folder (next to this file).
      Use simple file names without spaces, e.g. first-date.jpg, goa-trip-1.jpg
   2. Add one line per photo inside a section below:
        { src: "photos/first-date.jpg", caption: "Your 1-2 line comment here 💕" },
   3. Save this file and refresh the page.

   - You can rename sections, add new ones, or delete them.
   - Sections with no photos are hidden automatically.
   - Don't forget the comma after each line!
  ============================================================
*/

const photoSections = [
    {
        title: "Where It All Began 💕",
        subtitle: "The start of my favourite story",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-11 at 3.01.34 PM.jpeg", caption: "That happy little face when the flowers were for you. Worth it every time. 💐❤️" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.47.43 PM.jpeg", caption: "Red lights, your glasses, and that little smile. I was already gone. ❤️" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.10.41 PM.jpeg", caption: "Café dates with you are my favourite kind of day. ☕💕" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.57.49 PM.jpeg", caption: "You in front, me just happy to be in the frame with you. 😊" },
            // { src: "photos/first-date.jpg", caption: "Our first date. I was so nervous! 🙈" },
        ]
    },
    {
        title: "My Cutiepie 🥰",
        subtitle: "Just you, being adorable",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-11 at 3.01.47 PM.jpeg", caption: "Saree, jhumkas and that soft smile. How is one person this pretty? Unfair, Pandaaa. 🐼✨" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.48.04 PM.jpeg", caption: "That smile could light up the whole room. I'm just winking at my luck. 😉" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.48.17 PM.jpeg", caption: "You stole my heart, so I stole your glasses. Fair deal, Cutiepie. 🤓" },
        ]
    },
    {
        title: "Us, Together 💑",
        subtitle: "My favourite place is next to you",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-11 at 3.02.31 PM.jpeg", caption: "A whole lake and palace behind you, and you're still the most beautiful view. 💙🌊" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.46.19 PM.jpeg", caption: "Your happiest hugs are my safest place. 🤗💖" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.49.01 PM.jpeg", caption: "Some moments don't need words at all. 🖤" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.50.15 PM.jpeg", caption: "Your kisses fix every bad day, Darling. 😘" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.54.39 PM.jpeg", caption: "Late nights, dressed up, and only eyes for you. ✨" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.02.33 PM.jpeg", caption: "Your head on my shoulder, roses in your hand. Perfect, just like you. 🌹🖤" },
        ]
    },
    {
        title: "Our Adventures ✈️",
        subtitle: "Every trip is better with you, Darling",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-28 at 12.44.38 PM.jpeg", caption: "Sleepy car rides with your head on my shoulder. Best co-pilot ever. 🚗💕" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.03.07 PM.jpeg", caption: "On top of the world, and still you're the best view. 🏔️💛" },
            { src: "photos/WhatsApp Image 2026-12-11 at 1.52.02 PM.jpeg", caption: "A palace full of colours, and you're the most beautiful thing in it. 🏰🌈" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.04.22 PM.jpeg", caption: "Watching the sun go down with my head-on-shoulder girl. 🌅" },
            // { src: "photos/trip-1.jpg", caption: "Lost somewhere, but with you. 🗺️" },
        ]
    },
    {
        title: "Silly Us 🤪",
        subtitle: "Two weirdos who found each other",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-11 at 1.49.25 PM.jpeg", caption: "Duck-face kisses: my signature move. You're welcome. 😂" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.10.57 PM.jpeg", caption: "Arcade champions (and I'm still proud of those tickets). 🎮🎟️" },
            // { src: "photos/silly-1.jpg", caption: "We can never take a normal photo, can we? 😂" },
        ]
    },
    {
        title: "Our Forever, Wifeyy 💍",
        subtitle: "And this is just the beginning...",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-11 at 1.46.27 PM.jpeg", caption: "Dancing under the lights with you. I want every night to feel like this. 💃🕺" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.11.17 PM.jpeg", caption: "A rose for my forever. Can't wait to call you my wife for real. 🌹💍" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.50.29 PM.jpeg", caption: "Windswept hair, golden sky, and that look you give me. 🌅💛" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.48.59 PM.jpeg", caption: "Matching in yellow and white. We look like a couple, don't we? 😌💛" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.50.59 PM.jpeg", caption: "You in that saree... I just couldn't stop smiling. 💙" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.51.21 PM.jpeg", caption: "Lake views, matching blues, and your happiest smile. 💙🌊" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.56.56 PM.jpeg", caption: "You smiling, me photobombing. Our usual. 😜" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.47.33 PM.jpeg", caption: "My mysterious masked lady. Still recognised that smile instantly. 🎭✨" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.56.19 PM.jpeg", caption: "All dressed in black, leaning on me like it's the most natural thing. 🖤" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.56.19 PMqlkei.jpeg", caption: "Same night, same us, more glam. You were glowing. ✨" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.56.43 PM.jpeg", caption: "That laugh! Worth every second of waiting in the car. 😄🚗" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.53.40 PM.jpeg", caption: "Movie nights are better when you're the one next to me. 🍿🎬" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.54.26 PM.jpeg", caption: "Cosy booth, cosy us. My favourite place is right next to you. 🥰" },
            { src: "photos/WhatsApp Image 2026-12-11 at 2.57.07 PM.jpeg", caption: "Peace, love and a pout. Classic us. ✌️😗" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.19.20 PM.jpeg", caption: "A palace painted blue, and you made it look like a fairytale. 🏰💙" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.19.39 PM.jpeg", caption: "Pink blossoms everywhere, and you're still the prettiest flower here. 🌸🖤" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.19.56 PM.jpeg", caption: "My lakeside princess in powder blue. Straight out of a dream. 💙👑" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.20.21 PM.jpeg", caption: "That over-the-shoulder look in a green saree... I'm done for. 💚✨" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.20.29 PM.jpeg", caption: "Twirling in that saree like the whole world is watching. I know I am. 🥻💫" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.20.45 PM.jpeg", caption: "Roses in your hand, my arm around you. Best night ever. 🌹🖤" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.23.58 PM.jpeg", caption: "Photobooth kisses. The best souvenir we ever brought home. 📸💋" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.23.58 PM (1).jpeg", caption: "Sweet as cherries, and that giggle is my favourite sound. 🍒😘" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.23.58 PM (2).jpeg", caption: "You laughing, me hiding in your neck. Pure happiness on paper. 🧁💕" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.33.31 PM.jpeg", caption: "Your hand in mine on every drive. That's where it belongs. 🤝🚗" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.33.57 PM.jpeg", caption: "Wherever we're walking, I'm never letting go of this hand. 👫💕" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.34.30 PM.jpeg", caption: "A palace mirror, golden light, and my favourite person in the frame. 🪞💛" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.35.32 PM.jpeg", caption: "Comparing hands, and yours still fits perfectly in mine. 🖐️❤️" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.35.40 PM.jpeg", caption: "Side by side on the ice. Wobbly feet, steady hearts. ⛸️🧡" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.36.27 PM.jpeg", caption: "One rose and your biggest smile. Easiest win of my life. 🌹😁" },
            { src: "photos/WhatsApp Image 2026-12-11 at 3.36.31 PM.jpeg", caption: "Lake lights behind us, and you waving like the cutest tourist ever. 👋🌙" },
            { src: "photos/WhatsApp Image 2026-12-21 at 3.29.0193 PM.jpeg", caption: "On my shoulders, hand in the air, the whole crowd and the lights... and you were still my favourite part of the night. 🎶✨" },
            { src: "photos/WhatsApp Image 2026-12-21 at 3.29.09 PM.jpeg", caption: "Road trip mode: you smiling softly, me in my shades. Best co-pilot ever. 😎🚗" },
            { src: "photos/WhatsApp Image 2026-12-21 at 3.30.32 PM.jpeg", caption: "Your Happy Birthday Panda box, fairy lights and all. Worth every second of making it for you. 🎁🐼💖" },
            // { src: "photos/forever-1.jpg", caption: "Can't wait to call you my wife for real. 💍" },
        ]
    },
    {
        title: "Your Birthday Celebration 🎂",
        subtitle: "The night I got to celebrate YOU",
        photos: [
            { src: "photos/WhatsApp Image 2026-12-30 at 4.03.25 PM.jpeg", caption: "Flowers, cake, and that soft smile. Happy birthday, my love. 🎂💐" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.04.05 PM.jpeg", caption: "Car selfies with my birthday girl. That smile is everything. 🚗💕" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.03.45 PM.jpeg", caption: "Sleepy car rides with your head on my shoulder. Best co-pilot ever. 🚗💕" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.05.37 PM.jpeg", caption: "Silly faces with the birthday candle still glowing. This is us. 🤪🕯️" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.06.00 PM.jpeg", caption: "Your pout, my pout, and roses in the back. Birthday vibes. 😘🌹" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.06.51 PM.jpeg", caption: "With your mama, all dressed up. Family moments I'll treasure forever. 👨‍👧‍👦🖤" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.07.23 PM.jpeg", caption: "MJ and his girl. Your friendly neighbourhood couple. 🕷️❤️" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.09.51 PM.jpeg", caption: "Cosy dinner date, heads together. My happy place. 🍽️💛" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.10.07 PM.jpeg", caption: "Your hand in mine, tiny flowers between our fingers. This is love. 💐🤝" },
            { src: "photos/WhatsApp Image 2026-12-30 at 4.11.00 PM.jpeg", caption: "All our photobooth memories in one frame. Every kiss, every laugh, forever ours. 📸💋" },
        ]
    }
];
