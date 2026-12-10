// Moss Pet Logic
let hydration = 80;
const hydrationBar = document.getElementById('hydrationBar');
const hydrationText = document.getElementById('hydrationText');
const petMood = document.getElementById('petMood');
const mossPet = document.getElementById('mossPet');
const spritzBtn = document.getElementById('spritzBtn');

// Spritz button interaction
spritzBtn.addEventListener('click', () => {
    hydration = Math.min(100, hydration + 15);
    updatePetStatus();
    
    // Playful bounce effect on click
    mossPet.style.transform = 'scale(1.3) rotate(10deg)';
    setTimeout(() => {
        mossPet.style.transform = '';
    }, 300);
});

// Slowly dry out the moss over time (every 4 seconds)
setInterval(() => {
    hydration = Math.max(0, hydration - 5);
    updatePetStatus();
}, 4000);

function updatePetStatus() {
    hydrationBar.style.width = `${hydration}%`;
    hydrationText.textContent = `${hydration}%`;

    if (hydration > 75) {
        petMood.textContent = 'Super Plump & Hydrated';
        petMood.className = 'mood-tag happy';
        mossPet.textContent = '🟢';
    } else if (hydration > 40) {
        petMood.textContent = 'Feeling Cozy';
        petMood.className = 'mood-tag happy';
        mossPet.textContent = '🌿';
    } else if (hydration > 15) {
        petMood.textContent = 'A Bit Thirsty!';
        petMood.className = 'mood-tag thirsty';
        mossPet.textContent = '🤎';
    } else {
        petMood.textContent = 'Crunchy & Dry! Help!';
        petMood.className = 'mood-tag thirsty';
        mossPet.textContent = '🍂';
    }
}

// Quiz Logic
let currentStep = 1;
let answers = { A: 0, B: 0, C: 0 };

function selectOption(step, option) {
    answers[option]++;
    
    // Hide current step
    document.getElementById(`step${step}`).classList.remove('active');
    
    if (step < 3) {
        currentStep++;
        document.getElementById(`step${currentStep}`).classList.add('active');
    } else {
        showQuizResult();
    }
}

function showQuizResult() {
    const resultContainer = document.getElementById('quizResult');
    const resultTitle = document.getElementById('resultTitle');
    const resultDesc = document.getElementById('resultDesc');
    
    // Determine result based on highest score
    let maxOption = 'A';
    if (answers.B > answers.A && answers.B >= answers.C) maxOption = 'B';
    if (answers.C > answers.A && answers.C > answers.B) maxOption = 'C';
    
    if (maxOption === 'A') {
        resultTitle.textContent = 'Cushion Moss! 🟢';
        resultDesc.textContent = 'You love sleeping in, staying super cozy, and avoiding drama. You are soft, round, and bring peace to everyone around you!';
    } else if (maxOption === 'B') {
        resultTitle.textContent = 'Mood Moss! 🌿';
        resultDesc.textContent = 'You are elegant, expressive, and love a little bit of drama (in a stylish way). You change with the weather but always look gorgeous!';
    } else {
        resultTitle.textContent = 'Spanish Moss! 🍃';
        resultDesc.textContent = 'You are a wild, free spirit! You love climbing, hanging out in high places, and absorbing good vibes directly from the air!';
    }
    
    resultContainer.style.display = 'block';
}

function resetQuiz() {
    answers = { A: 0, B: 0, C: 0 };
    currentStep = 1;
    
    // Hide result
    document.getElementById('quizResult').style.display = 'none';
    
    // Reset steps
    for (let i = 1; i <= 3; i++) {
        document.getElementById(`step${i}`).classList.remove('active');
    }
    document.getElementById('step1').classList.add('active');
}
