const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');

const factor2El = document.getElementById('factor2');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score-display');
const starsDisplay = document.getElementById('stars-display');
const feedbackEl = document.getElementById('feedback-message');

const finalScoreEl = document.getElementById('final-score');
const finalStarsEl = document.getElementById('final-stars');

let score = 0;
let stars = 0;
let questionCount = 0;
let currentCorrectAnswer = 0;
const totalQuestions = 10;

const funnyFeedbacks = {
    correct: ["Amazing!", "You're a star!", "Super cool!", "Magic!", "Wow!", "Perfect!"],
    incorrect: ["Oops! Try again!", "Almost there!", "You can do it!", "Give it another go!"]
};

function startGame() {
    score = 0;
    stars = 0;
    questionCount = 0;
    updateStats();
    showScreen('game-screen');
    nextQuestion();
}

function nextQuestion() {
    if (questionCount >= totalQuestions) {
        showResults();
        return;
    }

    feedbackEl.textContent = '';
    feedbackEl.className = 'feedback';

    // Generate random 3x factor (1-12)
    const factor2 = Math.floor(Math.random() * 12) + 1;
    currentCorrectAnswer = 3 * factor2;

    factor2El.textContent = factor2;

    // Generate options
    const options = generateOptions(currentCorrectAnswer);
    renderOptions(options);

    questionCount++;
}

function generateOptions(correct) {
    const options = [correct];
    while (options.length < 4) {
        // Generate wrong answers that are also multiples of 3, or near the correct one
        const offset = (Math.floor(Math.random() * 5) - 2) * 3; // -6, -3, 0, 3, 6
        const randomFactor = Math.floor(Math.random() * 12) + 1;
        const wrong = (Math.random() > 0.5) ? (3 * randomFactor) : (correct + offset);

        if (wrong > 0 && !options.includes(wrong)) {
            options.push(wrong);
        }
    }
    return options.sort(() => Math.random() - 0.5);
}

function renderOptions(options) {
    optionsContainer.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => handleAnswer(opt, btn);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(selected, clickedBtn) {
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    if (selected === currentCorrectAnswer) {
        // Disable all buttons to prevent double-scoring
        buttons.forEach(btn => btn.disabled = true);
        clickedBtn.classList.add('correct-choice');

        score += 10;
        stars++;
        showFeedback(true);
        updateStats();

        // 🎉 VIBRANT CONFETTI CELEBRATION!
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FF00FF', '#00D2FF', '#FFD300', '#FF0000', '#00FF00']
        });

        // Funny Rabbit Reaction: Rainbow Flash
        const rabbit = document.querySelector('.rabbit');
        if (rabbit) {
            rabbit.classList.add('rainbow-flash');
            setTimeout(() => rabbit.classList.remove('rainbow-flash'), 1000);
        }

        setTimeout(nextQuestion, 1200);
    } else {
        clickedBtn.classList.add('incorrect-choice');
        clickedBtn.disabled = true;
        showFeedback(false);

        // Funny Failure: Shake the whole screen
        const container = document.querySelector('.game-container');
        container.classList.add('shake-container');
        setTimeout(() => container.classList.remove('shake-container'), 500);
    }
}

function showFeedback(isCorrect) {
    const feedbacks = isCorrect ? funnyFeedbacks.correct : funnyFeedbacks.incorrect;
    const msg = feedbacks[Math.floor(Math.random() * feedbacks.length)];
    feedbackEl.textContent = msg;
    feedbackEl.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
}

function updateStats() {
    scoreDisplay.textContent = score;
    starsDisplay.innerHTML = '';
    for (let i = 0; i < Math.min(stars, 10); i++) {
        starsDisplay.innerHTML += '<i data-lucide="star" class="star-icon"></i>';
    }
    if (stars > 10) {
        starsDisplay.innerHTML += `<span>+${stars - 10}</span>`;
    }
    lucide.createIcons();
}

function showResults() {
    finalScoreEl.textContent = score;
    finalStarsEl.innerHTML = starsDisplay.innerHTML;
    showScreen('result-screen');
    lucide.createIcons();
}

// Initialize Lucide icons on load
window.onload = () => {
    lucide.createIcons();
};

function showScreen(screenId) {
    [startScreen, gameScreen, resultScreen].forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

startBtn.onclick = startGame;
restartBtn.onclick = startGame;
