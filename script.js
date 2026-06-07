document.addEventListener("DOMContentLoaded", () => {
    const revealBtn = document.getElementById("revealBtn");
    const secretBox = document.getElementById("secretBox");
    const heartBg = document.getElementById("heartBg");

    // Button Click Event to Reveal Love Message
    revealBtn.addEventListener("click", () => {
        secretBox.classList.toggle("show");
        
        if (secretBox.classList.contains("show")) {
            revealBtn.innerText = "Close with Love ♥";
            // Extra burst of hearts when clicked
            for (let i = 0; i < 15; i++) {
                setTimeout(createHeart, i * 100);
            }
        } else {
            revealBtn.innerText = "Click Here My Love";
        }
    });

    // Function to generate floating background hearts
    function createHeart() {
        const heart = document.createElement("div");
        heart.classList.add("floating-heart");
        
        // Randomly pick a heart symbol
        const heartTypes = ["❤️", "💖", "💝", "💕", "🌸"];
        heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];
        
        // Random positioning and styling
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 3 + 3 + "s"; // between 3s and 6s
        heart.style.fontSize = Math.random() * 15 + 15 + "px"; // between 15px and 30px
        
        heartBg.appendChild(heart);

        // Remove heart after animation finishes
        setTimeout(() => {
            heart.remove();
        }, 6000);
    }

    // Continuously create background hearts
    setInterval(createHeart, 400);
});