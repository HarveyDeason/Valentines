// Captcha Logic
const captchaContainer = document.getElementById('captcha-container');
const mainContainer = document.getElementById('main-container');
const captchaQuestion = document.getElementById('captcha-question');
const captchaInput = document.getElementById('captcha-input');
const captchaSubmit = document.getElementById('captcha-submit');
const captchaFeedback = document.getElementById('captcha-feedback');

// Captcha sequence
const captchaQuestions = [
    {
        question: "Who is Harv's favourite woman on the planet?",
        answer: "shrutie",
        successMessage: "ACCESS GRANTED",
        clue: "cmon boo you know how i spell ittt"
    },
    {
        question: "What does Harv call Ms Khobes....🤔☁️",
        answer: "angel",
        successMessage: "IDENTITY CONFIRMED",
        clue: "She's fallen from aboveeee, but lost her wings"
    }
];

let currentQuestionIndex = 0;

// Initialize captcha
function initCaptcha() {
    captchaQuestion.textContent = captchaQuestions[currentQuestionIndex].question;
    captchaInput.value = '';
    captchaFeedback.textContent = '';
    captchaFeedback.className = 'captcha-feedback';
    
    captchaSubmit.addEventListener('click', checkAnswer);
    captchaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
}

// Check captcha answer
function checkAnswer() {
    const userAnswer = captchaInput.value.trim().toLowerCase();
    const currentQuestion = captchaQuestions[currentQuestionIndex];
    
    if (currentQuestionIndex === 1) {
        // Second question: check if answer includes "angel"
        if (userAnswer.includes('angel')) {
            showSuccess(currentQuestion.successMessage);
            setTimeout(nextQuestion, 1500);
        } else {
            showError("Try again mehbooba");
        }
    } else {
        // First and third questions: exact match
        if (userAnswer === currentQuestion.answer) {
            showSuccess(currentQuestion.successMessage);
            setTimeout(nextQuestion, 1500);
        } else {
            showError("Oops! Try again. 💭");
        }
    }
}

// Show success message
function showSuccess(message) {
    captchaFeedback.textContent = message;
    captchaFeedback.className = 'captcha-feedback captcha-success';
    captchaInput.style.borderColor = '#00b894';
    captchaInput.style.boxShadow = '0 0 10px rgba(0, 184, 148, 0.3)';
}

// Show error message
function showError(message) {
    captchaFeedback.textContent = message;
    captchaFeedback.className = 'captcha-feedback captcha-error';
    captchaInput.style.borderColor = '#d63031';
    captchaInput.style.boxShadow = '0 0 10px rgba(214, 48, 49, 0.3)';
    
    // Show clue for current question
    const currentQuestion = captchaQuestions[currentQuestionIndex];
    const clueElement = document.getElementById('captcha-clue');
    clueElement.textContent = currentQuestion.clue;
    clueElement.style.opacity = '1';
    
    // Shake effect
    captchaInput.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        captchaInput.style.animation = '';
    }, 500);
}

// Move to next question or unlock main content
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < captchaQuestions.length) {
        captchaQuestion.textContent = captchaQuestions[currentQuestionIndex].question;
        captchaInput.value = '';
        captchaFeedback.textContent = '';
        captchaFeedback.className = 'captcha-feedback';
        captchaInput.style.borderColor = '#ddd';
        captchaInput.style.boxShadow = 'none';
        
        // Hide clue when moving to next question
        const clueElement = document.getElementById('captcha-clue');
        clueElement.textContent = '';
        clueElement.style.opacity = '0';
    } else {
        // All questions answered correctly - unlock main content
        unlockValentine();
    }
}

// Unlock main valentine content
function unlockValentine() {
    captchaContainer.style.display = 'none';
    
    // Redirect directly to love scale page instead of showing main valentine container
    window.location.href = 'love-scale.html';
}

// Moving No Button Logic
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const container = document.querySelector('.container');
const valentineBox = document.querySelector('.valentine-box');
const question = document.querySelector('.question');
const buttonsContainer = document.querySelector('.buttons-container');
const successMsg = document.getElementById('success-msg');

// No button text change only (no moving)
function changeNoButtonText() {
    // Just change the text, no moving or hiding
    // The text change is handled in the click event
}

// Playful responses for the No button
const noResponses = [
    "Try again! 😏",
    "I'll jiggle your boo's! 🤪", 
    "Try againnnnnn madame cutie! 💕",
    "Try again cutest frutie patootie of thy angels from above! 🌟",
    "Are you sure? 💭",
    "Think again! 🤔",
    "I won't give up! 😤",
    "You're breaking my heart! 💔",
    "Please say yes! 🥺",
    "Let's try this again... 🔄"
];

let noClickCount = 0;
let isMoving = false;
let moveInterval;

// Remove the mouseenter event to prevent the button from moving around
// The button will now only hide when clicked

noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (noClickCount < noResponses.length) {
        // Update button text with playful response
        noBtn.textContent = noResponses[noClickCount] + " 😕";
        noClickCount++;
        
        // Make button bigger with each click (smoothly)
        const currentSize = parseInt(window.getComputedStyle(noBtn).fontSize);
        noBtn.style.transition = 'none'; // Remove transitions to prevent flash
        noBtn.style.fontSize = (currentSize + 2) + 'px';
        
        // Add shake animation
        noBtn.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            noBtn.style.animation = '';
        }, 500);
        
        // Just change the text, no moving or hiding
        // The button stays in place and just shows a new message
    } else {
        // Reset after all responses
        noClickCount = 0;
        noBtn.textContent = "No 😕";
        noBtn.style.fontSize = '16px';
        // Reset to original position
        noBtn.style.position = 'static';
        noBtn.style.left = 'auto';
        noBtn.style.top = 'auto';
        noBtn.style.zIndex = 'auto';
        noBtn.style.opacity = '1';
    }
    
    // Redirect to love scale page after a short delay
    setTimeout(() => {
        window.location.href = 'love-scale.html';
    }, 500);
});

// Yes button click handler
yesBtn.addEventListener('click', () => {
    // Add success animation
    document.body.classList.add('success');
    valentineBox.classList.add('success');
    
    // Hide buttons and show success message
    buttonsContainer.style.display = 'none';
    successMsg.style.display = 'block';
    
    // Create confetti effect
    createConfetti();
    
    // Redirect to love scale page after 2 seconds
    setTimeout(() => {
        window.location.href = 'love-scale.html';
    }, 2000);
});

// Moving logic
function startMoving(speed = 100) {
    isMoving = true;
    noBtn.classList.add('moving');
    
    moveInterval = setInterval(() => {
        // Get container boundaries
        const containerRect = valentineBox.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        
        // Calculate random position within container
        const maxX = containerRect.width - btnRect.width;
        const maxY = containerRect.height - btnRect.height;
        
        // Random position
        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;
        
        // Apply new position
        noBtn.style.position = 'absolute';
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        
    }, speed);
}

function stopMoving() {
    isMoving = false;
    noBtn.classList.remove('moving');
    clearInterval(moveInterval);
    
    // Reset position to center
    noBtn.style.position = 'static';
    noBtn.style.left = 'auto';
    noBtn.style.top = 'auto';
}

// Create confetti effect
function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti';
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 50; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        
        // Random position at top
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = '-20px';
        
        // Random size
        const size = Math.random() * 10 + 5;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        
        // Random color
        const colors = ['#ff4757', '#2ed573', '#ffd700', '#70a1ff', '#ff6b81'];
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Random rotation
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Animation duration
        piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
        
        confettiContainer.appendChild(piece);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 3000);
}

// Add some extra playful interactions
document.addEventListener('mousemove', (e) => {
    // Make hearts follow cursor slightly (only hearts, not the no button)
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        const x = (e.clientX - window.innerWidth / 2) / 20;
        const y = (e.clientY - window.innerHeight / 2) / 20;
        
        heart.style.transform = `translate(${x}px, ${y}px) rotate(${index * 10}deg)`;
    });
    
    // Make bear characters follow cursor with a different effect
    const bears = document.querySelectorAll('.bear-character');
    bears.forEach((bear, index) => {
        const bearX = (e.clientX - window.innerWidth / 2) / 15;
        const bearY = (e.clientY - window.innerHeight / 2) / 15;
        
        // Gentle floating effect for bears
        bear.style.transform = `translate(${bearX}px, ${bearY}px) rotate(${index * 5}deg)`;
    });
    
    // Ensure no button doesn't follow cursor
    if (noBtn.style.position === 'fixed') {
        // Keep the no button in its current fixed position
        // Don't let any cursor movement affect it
    }
});

// Add click interactions for bear characters
const bears = document.querySelectorAll('.bear-character');
bears.forEach(bear => {
    bear.addEventListener('click', () => {
        // Make bear bounce and change expression
        bear.style.transform = 'scale(1.5) translateY(-30px)';
        bear.style.transition = 'all 0.3s ease';
        
        // Change emoji to a different bear expression
        const currentEmoji = bear.textContent;
        const newEmojis = ['🧸', '🐻', '🐼', '🐨', '🐻‍❄️'];
        const currentIndex = newEmojis.indexOf(currentEmoji);
        const nextIndex = (currentIndex + 1) % newEmojis.length;
        
        setTimeout(() => {
            bear.textContent = newEmojis[nextIndex];
            bear.style.transform = 'scale(1) translateY(0)';
        }, 300);
        
        // Create a small heart burst
        createHeartBurst(bear);
    });
});

// Function to create heart burst from bear
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart-burst';
        heart.textContent = '❤️';
        heart.style.position = 'fixed';
        heart.style.left = (rect.left + rect.width / 2) + 'px';
        heart.style.top = (rect.top + rect.height / 2) + 'px';
        heart.style.fontSize = '20px';
        heart.style.zIndex = '1000';
        heart.style.pointerEvents = 'none';
        
        // Random direction
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 50 + 30;
        const vx = Math.cos(angle) * distance;
        const vy = Math.sin(angle) * distance;
        
        container.appendChild(heart);
        
        // Animate
        let startTime = null;
        function animate(timestamp) {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            
            const currentX = vx * (progress / 1000);
            const currentY = vy * (progress / 1000) + (progress / 1000) * 50; // gravity effect
            
            heart.style.transform = `translate(${currentX}px, ${currentY}px) rotate(${progress / 10}deg)`;
            heart.style.opacity = 1 - (progress / 1000);
            
            if (progress < 1000) {
                requestAnimationFrame(animate);
            } else {
                container.removeChild(heart);
            }
        }
        requestAnimationFrame(animate);
    }
}

// Keyboard easter egg - pressing space makes hearts bigger
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        const hearts = document.querySelectorAll('.heart');
        hearts.forEach(heart => {
            heart.style.transform += ' scale(1.5)';
            setTimeout(() => {
                heart.style.transform = heart.style.transform.replace(' scale(1.5)', '');
            }, 200);
        });
    }
});

// Add shake animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        50% { transform: translateX(10px); }
        75% { transform: translateX(-5px); }
        100% { transform: translateX(0); }
    }
`;
document.head.appendChild(style);

// Initialize the captcha when page loads
initCaptcha();
