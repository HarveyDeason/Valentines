// Love Scale Logic
const heartCount = document.getElementById('heartCount');
const numberDisplay = document.getElementById('numberDisplay');
const finalMessage = document.getElementById('finalMessage');

// Love responses for each number
const loveResponses = {
    1: "Just a little bit? 🤏",
    2: "A bit more than that! 📏",
    3: "Getting warmer! 🔥",
    4: "You're melting my heart! 💘",
    5: "Halfway to infinity! 🌌",
    6: "More than halfway! 🚀",
    7: "You're amazing! ⭐",
    8: "Out of this world! 🌠",
    9: "Almost perfect! ✨",
    10: "Perfect score! 🏆"
};

// Update love scale
function updateLove(number) {
    // Update number display
    numberDisplay.textContent = number;
    
    // Update heart count
    let hearts = '';
    for (let i = 0; i < number; i++) {
        hearts += '❤️';
    }
    heartCount.textContent = hearts;
    
    // Add pulse animation
    heartCount.style.animation = 'pulse 0.5s ease-in-out';
    setTimeout(() => {
        heartCount.style.animation = '';
    }, 500);
    
    // Add bounce to the clicked button
    const buttons = document.querySelectorAll('.scale-btn');
    buttons.forEach(btn => btn.style.transform = '');
    
    const clickedButton = event.target;
    clickedButton.style.transform = 'scale(1.2)';
    setTimeout(() => {
        clickedButton.style.transform = '';
    }, 200);
    
    // Show response message with proper positioning
    if (number === 10) {
        setTimeout(() => {
            finalMessage.style.display = 'block';
            finalMessage.style.animation = 'slideIn 0.5s ease-out';
            createRainbowConfetti();
        }, 1000);
    } else {
        // Show temporary response message for other numbers
        showTemporaryResponse(loveResponses[number], number);
    }
}

// Function to show temporary response message
function showTemporaryResponse(message, number) {
    // Create a temporary message element
    const tempMessage = document.createElement('div');
    tempMessage.className = 'temp-response';
    tempMessage.textContent = message;
    
    // Style the temporary message
    tempMessage.style.position = 'absolute';
    tempMessage.style.top = '50%';
    tempMessage.style.left = '50%';
    tempMessage.style.transform = 'translate(-50%, -50%)';
    tempMessage.style.background = 'rgba(255, 255, 255, 0.95)';
    tempMessage.style.padding = '20px 40px';
    tempMessage.style.borderRadius = '15px';
    tempMessage.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    tempMessage.style.zIndex = '1000';
    tempMessage.style.fontSize = '1.5rem';
    tempMessage.style.fontWeight = '600';
    tempMessage.style.color = '#ff4757';
    tempMessage.style.textAlign = 'center';
    tempMessage.style.animation = 'fadeInOut 2s ease-in-out';
    tempMessage.style.pointerEvents = 'none';
    
    // Add heart emoji based on number
    const hearts = '❤️'.repeat(number);
    tempMessage.innerHTML = `<div style="font-size: 2rem; margin-bottom: 10px;">${hearts}</div><div>${message}</div>`;
    
    // Add to container
    const container = document.querySelector('.valentine-box');
    container.appendChild(tempMessage);
    
    // Remove after animation
    setTimeout(() => {
        if (tempMessage.parentNode) {
            tempMessage.parentNode.removeChild(tempMessage);
        }
    }, 2000);
}

// Pro Max celebration
function celebrateProMax() {
    // Hide scale and question text, show final message
    document.querySelector('.love-scale-container').style.display = 'none';
    document.getElementById('loveScaleQuestion').style.display = 'none';
    document.getElementById('loveScaleSubQuestion').style.display = 'none';
    finalMessage.style.display = 'block';
    finalMessage.style.animation = 'slideIn 0.5s ease-out';
    
    // Change text for Pro Max
    finalMessage.querySelector('h3').textContent = "Pro Max Love! 📱💎";
    finalMessage.querySelector('.love-text').textContent = "You've unlocked the ultimate level of love! Beyond infinity and back! 🌈✨";
    
    // Create epic confetti
    createEpicConfetti();
    
    // Make hearts grow and float
    const hearts = document.querySelectorAll('.infinity-heart');
    hearts.forEach((heart, index) => {
        setTimeout(() => {
            heart.style.transform = 'scale(2)';
            heart.style.transition = 'transform 1s ease';
        }, index * 200);
    });
}

// Create rainbow confetti
function createRainbowConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti';
    document.body.appendChild(confettiContainer);
    
    const colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    
    for (let i = 0; i < 100; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        
        // Random position at top
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = '-20px';
        
        // Random size
        const size = Math.random() * 15 + 5;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        
        // Rainbow colors
        piece.style.backgroundColor = colors[i % colors.length];
        
        // Random rotation
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Animation duration
        piece.style.animationDuration = (Math.random() * 3 + 3) + 's';
        
        confettiContainer.appendChild(piece);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 5000);
}

// Create epic confetti for Pro Max
function createEpicConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti';
    document.body.appendChild(confettiContainer);
    
    const emojis = ['💎', '📱', '👑', '✨', '🌟', '🎉', '🎊', '❤️', '💕', '💖'];
    
    for (let i = 0; i < 150; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        
        // Random position at top
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = '-20px';
        
        // Random size
        const size = Math.random() * 20 + 10;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        
        // Random emoji
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        piece.textContent = emoji;
        piece.style.fontSize = size + 'px';
        piece.style.backgroundColor = 'transparent';
        
        // Random rotation
        piece.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        // Animation duration
        piece.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        confettiContainer.appendChild(piece);
    }
    
    // Remove confetti after animation
    setTimeout(() => {
        document.body.removeChild(confettiContainer);
    }, 6000);
}

// Add some extra interactions
document.addEventListener('mousemove', (e) => {
    // Make hearts follow cursor slightly
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach((heart, index) => {
        const x = (e.clientX - window.innerWidth / 2) / 15;
        const y = (e.clientY - window.innerHeight / 2) / 15;
        
        heart.style.transform = `translate(${x}px, ${y}px) rotate(${index * 15}deg)`;
    });
    
    // Make bear characters follow cursor with a gentle effect
    const bears = document.querySelectorAll('.bear-character');
    bears.forEach((bear, index) => {
        const bearX = (e.clientX - window.innerWidth / 2) / 12;
        const bearY = (e.clientY - window.innerHeight / 2) / 12;
        
        // Gentle floating effect for bears
        bear.style.transform = `translate(${bearX}px, ${bearY}px) rotate(${index * 8}deg)`;
    });
});

// Add click interactions for bear characters on love scale page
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

// Function to create heart burst from bear (shared with main page)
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

// Keyboard easter egg - pressing Enter triggers Pro Max
document.addEventListener('keydown', (e) => {
    if (e.code === 'Enter') {
        celebrateProMax();
    }
});

// Add additional CSS for love scale page
const loveScaleStyle = document.createElement('style');
loveScaleStyle.textContent = `
    .love-scale-body {
        background-color: #fff5f7;
        background-image: 
            radial-gradient(circle at 20% 20%, rgba(255, 71, 87, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(46, 213, 115, 0.15) 0%, transparent 50%);
    }
    
    .love-scale-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 30px;
    }
    
    .scale-display {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        max-width: 100%;
        width: 100%;
    }
    
    .heart-count {
        font-size: 4rem;
        animation: floatHearts 2s ease-in-out infinite;
        text-align: center;
        white-space: nowrap;
        width: auto;
        min-width: 100%;
    }
    
    .number-display {
        font-size: 3rem;
        font-weight: bold;
        color: #ff4757;
        text-shadow: 2px 2px 0 rgba(255, 255, 255, 0.5);
    }
    
    .scale-buttons {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 10px;
        width: 100%;
        max-width: 400px;
    }
    
    .scale-btn {
        background: linear-gradient(135deg, #ff7675, #fd79a8);
        border: none;
        border-radius: 50px;
        padding: 15px;
        font-size: 1.2rem;
        font-weight: bold;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    }
    
    .scale-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 20px rgba(255, 118, 117, 0.4);
    }
    
    .pro-max-btn {
        background: linear-gradient(135deg, #feca57, #ff9ff3);
        border: none;
        border-radius: 50px;
        padding: 20px 40px;
        font-size: 1.5rem;
        font-weight: bold;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        text-transform: uppercase;
        letter-spacing: 2px;
        animation: pulseProMax 2s infinite;
    }
    
    .pro-max-btn:hover {
        transform: translateY(-5px) scale(1.05);
        box-shadow: 0 12px 30px rgba(254, 202, 87, 0.6);
    }
    
    @keyframes pulseProMax {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes floatHearts {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-10px) rotate(180deg); }
    }
    
    .final-message {
        text-align: center;
        animation: slideIn 0.5s ease-out;
    }
    
    .final-message h3 {
        color: #ff4757;
        font-size: 2rem;
        margin-bottom: 15px;
    }
    
    .love-text {
        color: #2f3542;
        font-size: 1.2rem;
        margin-bottom: 20px;
        font-style: italic;
    }
    
    .infinity-hearts {
        display: flex;
        justify-content: center;
        gap: 15px;
        margin-bottom: 20px;
    }
    
    .infinity-heart {
        font-size: 2rem;
        animation: floatInfinity 3s ease-in-out infinite;
    }
    
    .infinity-heart:nth-child(odd) {
        animation-delay: 0.5s;
    }
    
    @keyframes floatInfinity {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-15px); }
    }
    
    /* Responsive adjustments */
    @media (max-width: 768px) {
        .scale-buttons {
            grid-template-columns: repeat(5, 1fr);
            gap: 8px;
            max-width: 100%;
            width: 100%;
        }
        
        .scale-btn {
            padding: 10px 15px;
            font-size: 1rem;
            min-height: 45px;
        }
        
        .pro-max-btn {
            padding: 12px 25px;
            font-size: 1.1rem;
            width: 100%;
            max-width: 300px;
        }
        
        .heart-count {
            font-size: 2.5rem;
            min-height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .number-display {
            font-size: 2rem;
        }
        
        .valentine-box {
            max-width: 95vw;
            width: 100%;
        }
    }
    
    @media (max-width: 480px) {
        .scale-buttons {
            grid-template-columns: repeat(3, 1fr);
        }
        
        .scale-btn {
            padding: 8px 10px;
            font-size: 0.9rem;
            min-height: 40px;
        }
        
        .pro-max-btn {
            font-size: 1rem;
            padding: 10px 20px;
        }
        
        .heart-count {
            font-size: 2rem;
        }
        
        .number-display {
            font-size: 1.5rem;
        }
    }
`;
document.head.appendChild(loveScaleStyle);

// Valentine Proposal Logic
const valentineProposal = document.getElementById('valentineProposal');
const proposalYesBtn = document.getElementById('proposal-yes-btn');
const proposalNoBtn = document.getElementById('proposal-no-btn');
const proposalSuccessMsg = document.getElementById('proposalSuccessMsg');

// Proposal No button responses (same as original)
const proposalNoResponses = [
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

let proposalNoClickCount = 0;

// Show valentine proposal after love scale interaction
function showValentineProposal() {
    // Hide the love scale container and question text
    document.querySelector('.love-scale-container').style.display = 'none';
    document.querySelector('.final-message').style.display = 'none';
    document.getElementById('loveScaleQuestion').style.display = 'none';
    document.getElementById('loveScaleSubQuestion').style.display = 'none';
    
    // Show valentine proposal with stronger visibility
    valentineProposal.style.display = 'block';
    valentineProposal.style.opacity = '1';
    valentineProposal.style.transform = 'translateY(0)';
    valentineProposal.style.visibility = 'visible';
    
    // Create gentle confetti for the proposal
    createProposalConfetti();
}

// Yes button click handler for proposal
proposalYesBtn.addEventListener('click', () => {
    // Add success animation
    document.body.classList.add('success');
    valentineProposal.classList.add('success');
    
    // Hide question text and buttons, show success message
    const proposalTitle = valentineProposal.querySelector('.proposal-title');
    const proposalSubQuestion = valentineProposal.querySelector('.sub-question');
    if (proposalTitle) proposalTitle.style.display = 'none';
    if (proposalSubQuestion) proposalSubQuestion.style.display = 'none';
    
    proposalYesBtn.style.display = 'none';
    proposalNoBtn.style.display = 'none';
    proposalSuccessMsg.style.display = 'block';
    
    // Create confetti effect
    createConfetti();
    
    // Stay on this page to show the success message
});

// No button click handler for proposal
proposalNoBtn.addEventListener('click', () => {
    // Add playful animation
    proposalNoBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        proposalNoBtn.style.transform = 'scale(1)';
    }, 200);
    
    if (proposalNoClickCount < proposalNoResponses.length) {
        // Update button text with playful response
        proposalNoBtn.textContent = proposalNoResponses[proposalNoClickCount] + " 😕";
        proposalNoClickCount++;
        
        // Make Yes button bigger with each No click
        const currentSize = parseInt(window.getComputedStyle(proposalYesBtn).fontSize);
        proposalYesBtn.style.transition = 'none'; // Remove transitions to prevent flash
        proposalYesBtn.style.fontSize = (currentSize + 2) + 'px';
        
        // Add shake animation to No button
        proposalNoBtn.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            proposalNoBtn.style.animation = '';
        }, 500);
        
        // Add bounce to Yes button
        proposalYesBtn.style.transform = 'scale(1.1)';
        setTimeout(() => {
            proposalYesBtn.style.transform = '';
        }, 200);
        
    } else {
        // Reset after all responses
        proposalNoClickCount = 0;
        proposalNoBtn.textContent = "No 😕";
        proposalNoBtn.style.fontSize = '16px';
        // Reset Yes button size
        proposalYesBtn.style.fontSize = '16px';
    }
});

// Create proposal confetti
function createProposalConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.className = 'confetti';
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 30; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        
        // Random position at top
        piece.style.left = Math.random() * 100 + '%';
        piece.style.top = '-20px';
        
        // Random size
        const size = Math.random() * 10 + 5;
        piece.style.width = size + 'px';
        piece.style.height = size + 'px';
        
        // Valentine colors
        const colors = ['#ff4757', '#ff7675', '#fd79a8', '#ff9ff3'];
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

// Modify the updateLove function to show proposal after number 10
function updateLove(number) {
    // Update number display
    numberDisplay.textContent = number;
    
    // Update heart count
    let hearts = '';
    for (let i = 0; i < number; i++) {
        hearts += '❤️';
    }
    heartCount.textContent = hearts;
    
    // Add pulse animation
    heartCount.style.animation = 'pulse 0.5s ease-in-out';
    setTimeout(() => {
        heartCount.style.animation = '';
    }, 500);
    
    // Add bounce to the clicked button
    const buttons = document.querySelectorAll('.scale-btn');
    buttons.forEach(btn => btn.style.transform = '');
    
    const clickedButton = event.target;
    clickedButton.style.transform = 'scale(1.2)';
    setTimeout(() => {
        clickedButton.style.transform = '';
    }, 200);
    
    // Show response message with proper positioning
    if (number === 10) {
        setTimeout(() => {
            finalMessage.style.display = 'block';
            finalMessage.style.animation = 'slideIn 0.5s ease-out';
            createRainbowConfetti();
            
            // Show valentine proposal after a delay
            setTimeout(showValentineProposal, 3000);
        }, 1000);
    } else {
        // Show temporary response message for other numbers
        showTemporaryResponse(loveResponses[number], number);
    }
}

// Modify the celebrateProMax function to show proposal
function celebrateProMax() {
    // Hide scale and question text, show final message
    document.querySelector('.love-scale-container').style.display = 'none';
    document.getElementById('loveScaleQuestion').style.display = 'none';
    document.getElementById('loveScaleSubQuestion').style.display = 'none';
    finalMessage.style.display = 'block';
    finalMessage.style.animation = 'slideIn 0.5s ease-out';
    
    // Change text for Pro Max
    finalMessage.querySelector('h3').textContent = "Pro Max Love! 📱💎";
    finalMessage.querySelector('.love-text').textContent = "You've unlocked the ultimate level of love! Beyond infinity and back! 🌈✨";
    
    // Create epic confetti
    createEpicConfetti();
    
    // Make hearts grow and float
    const hearts = document.querySelectorAll('.infinity-heart');
    hearts.forEach((heart, index) => {
        setTimeout(() => {
            heart.style.transform = 'scale(2)';
            heart.style.transition = 'transform 1s ease';
        }, index * 200);
    });
    
    // Add Next button for user control
    addNextButton();
}

// Add Next button to final message
function addNextButton() {
    // Check if button already exists
    if (document.getElementById('nextButton')) {
        return;
    }
    
    const nextBtn = document.createElement('button');
    nextBtn.id = 'nextButton';
    nextBtn.className = 'next-btn';
    nextBtn.textContent = 'Next 💕';
    nextBtn.style.marginTop = '20px';
    nextBtn.style.padding = '15px 40px';
    nextBtn.style.fontSize = '1.2rem';
    nextBtn.style.fontWeight = 'bold';
    nextBtn.style.backgroundColor = '#ff4757';
    nextBtn.style.color = 'white';
    nextBtn.style.border = 'none';
    nextBtn.style.borderRadius = '50px';
    nextBtn.style.cursor = 'pointer';
    nextBtn.style.transition = 'all 0.3s ease';
    nextBtn.style.boxShadow = '0 6px 20px rgba(255, 71, 87, 0.4)';
    
    nextBtn.addEventListener('mouseenter', () => {
        nextBtn.style.transform = 'translateY(-3px) scale(1.05)';
        nextBtn.style.boxShadow = '0 12px 30px rgba(255, 71, 87, 0.6)';
    });
    
    nextBtn.addEventListener('mouseleave', () => {
        nextBtn.style.transform = 'translateY(0) scale(1)';
        nextBtn.style.boxShadow = '0 6px 20px rgba(255, 71, 87, 0.4)';
    });
    
    nextBtn.addEventListener('click', () => {
        // Remove the Next button
        nextBtn.remove();
        // Show valentine proposal
        showValentineProposal();
    });
    
    finalMessage.appendChild(nextBtn);
}
