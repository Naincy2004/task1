// Flappy Bird - 4 Controls Game
// Game states and variables
const GAME_STATES = {
    START: 'start',
    PLAYING: 'playing',
    PAUSED: 'paused',
    GAME_OVER: 'gameOver'
};

let gameState = GAME_STATES.START;
let canvas, ctx;
let gameLoop;
let score = 0;
let highScore = 0;

// Game settings
const GAME_CONFIG = {
    gravity: 0.3,        // Reduced from 0.6 for easier gameplay
    jumpPower: -7,       // Reduced from -12 for gentler jumps
    divePower: 5,        // Reduced from 8 for smoother diving
    pipeWidth: 60,
    pipeGap: 180,        // Increased gap from 150 for easier navigation
    pipeSpeed: 2,
    pipeSpawnRate: 90, // frames between pipe spawns
    birdSize: 20
};

// Bird object
const bird = {
    x: 80,
    y: 250,
    width: GAME_CONFIG.birdSize,
    height: GAME_CONFIG.birdSize,
    velocity: 0,
    rotation: 0
};

// Game objects
let pipes = [];
let frameCount = 0;
let keys = {};

// DOM elements
let scoreElement, highScoreElement, gameOverlay, startScreen, pauseScreen, gameOverScreen;
let startButton, restartButton;

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeGame();
    setupEventListeners();
    loadHighScore();
    gameLoop = requestAnimationFrame(update);
});

function initializeGame() {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');
    
    // Get DOM elements
    scoreElement = document.getElementById('score');
    highScoreElement = document.getElementById('highScore');
    gameOverlay = document.getElementById('gameOverlay');
    startScreen = document.getElementById('startScreen');
    pauseScreen = document.getElementById('pauseScreen');
    gameOverScreen = document.getElementById('gameOverScreen');
    startButton = document.getElementById('startButton');
    restartButton = document.getElementById('restartButton');
    
    // Set initial display
    updateDisplay();
}

function setupEventListeners() {
    // Keyboard controls
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    
    // Button controls
    startButton.addEventListener('click', startGame);
    restartButton.addEventListener('click', restartGame);
    
    // Prevent default behavior for game keys
    document.addEventListener('keydown', function(e) {
        if (['Space', 'ArrowUp', 'ArrowDown', 'KeyP', 'KeyR', 'KeyW', 'KeyS'].includes(e.code)) {
            e.preventDefault();
        }
    });
}

function handleKeyDown(e) {
    keys[e.code] = true;
    
    switch(e.code) {
        case 'Space':
        case 'ArrowUp':
        case 'KeyW':
            if (gameState === GAME_STATES.START) {
                startGame();
            } else if (gameState === GAME_STATES.PLAYING) {
                flap();
            }
            break;
            
        case 'ArrowDown':
        case 'KeyS':
            if (gameState === GAME_STATES.PLAYING) {
                dive();
            }
            break;
            
        case 'KeyP':
            if (gameState === GAME_STATES.PLAYING) {
                pauseGame();
            } else if (gameState === GAME_STATES.PAUSED) {
                resumeGame();
            }
            break;
            
        case 'KeyR':
            if (gameState === GAME_STATES.GAME_OVER) {
                restartGame();
            }
            break;
    }
}

function handleKeyUp(e) {
    keys[e.code] = false;
}

function startGame() {
    gameState = GAME_STATES.PLAYING;
    bird.y = 250;
    bird.velocity = 0;
    bird.rotation = 0;
    pipes = [];
    score = 0;
    frameCount = 0;
    updateDisplay();
}

function pauseGame() {
    gameState = GAME_STATES.PAUSED;
    updateDisplay();
}

function resumeGame() {
    gameState = GAME_STATES.PLAYING;
    updateDisplay();
}

function restartGame() {
    startGame();
}

function flap() {
    bird.velocity = GAME_CONFIG.jumpPower;
    bird.rotation = -0.3;
}

function dive() {
    bird.velocity += GAME_CONFIG.divePower;
    bird.rotation = 0.3;
}

function gameOver() {
    gameState = GAME_STATES.GAME_OVER;
    
    // Update high score
    if (score > highScore) {
        highScore = score;
        saveHighScore();
    }
    
    updateDisplay();
}

function updateDisplay() {
    // Update score display
    scoreElement.textContent = score;
    highScoreElement.textContent = highScore;
    
    // Show/hide overlays
    gameOverlay.style.display = 'block';
    startScreen.style.display = 'none';
    pauseScreen.style.display = 'none';
    gameOverScreen.style.display = 'none';
    
    switch(gameState) {
        case GAME_STATES.START:
            startScreen.style.display = 'block';
            break;
        case GAME_STATES.PAUSED:
            pauseScreen.style.display = 'block';
            break;
        case GAME_STATES.GAME_OVER:
            gameOverScreen.style.display = 'block';
            document.getElementById('finalScore').textContent = score;
            break;
        case GAME_STATES.PLAYING:
            gameOverlay.style.display = 'none';
            break;
    }
}

function update() {
    if (gameState === GAME_STATES.PLAYING) {
        updateGame();
    }
    
    render();
    gameLoop = requestAnimationFrame(update);
}

function updateGame() {
    frameCount++;
    
    // Update bird physics
    bird.velocity += GAME_CONFIG.gravity;
    bird.y += bird.velocity;
    bird.rotation = Math.min(Math.max(bird.velocity * 0.02, -0.5), 0.5);
    
    // Spawn pipes
    if (frameCount % GAME_CONFIG.pipeSpawnRate === 0) {
        spawnPipe();
    }
    
    // Update pipes
    for (let i = pipes.length - 1; i >= 0; i--) {
        const pipe = pipes[i];
        pipe.x -= GAME_CONFIG.pipeSpeed;
        
        // Remove pipes that are off screen
        if (pipe.x + GAME_CONFIG.pipeWidth < 0) {
            pipes.splice(i, 1);
            continue;
        }
        
        // Check scoring
        if (!pipe.scored && pipe.x + GAME_CONFIG.pipeWidth < bird.x) {
            pipe.scored = true;
            score++;
        }
    }
    
    // Check collisions
    if (checkCollisions()) {
        gameOver();
    }
}

function spawnPipe() {
    const gapY = Math.random() * (canvas.height - GAME_CONFIG.pipeGap - 100) + 50;
    
    pipes.push({
        x: canvas.width,
        topHeight: gapY,
        bottomY: gapY + GAME_CONFIG.pipeGap,
        bottomHeight: canvas.height - gapY - GAME_CONFIG.pipeGap,
        scored: false
    });
}

function checkCollisions() {
    // Check ground and ceiling collision
    if (bird.y + bird.height >= canvas.height - 50 || bird.y <= 0) {
        return true;
    }
    
    // Check pipe collisions
    for (const pipe of pipes) {
        if (bird.x < pipe.x + GAME_CONFIG.pipeWidth &&
            bird.x + bird.width > pipe.x &&
            (bird.y < pipe.topHeight || bird.y + bird.height > pipe.bottomY)) {
            return true;
        }
    }
    
    return false;
}

function render() {
    // Clear canvas
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw clouds first (background)
    drawClouds();
    
    // Draw ground
    ctx.fillStyle = '#8FBC8F';
    ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
    
    // Draw pipes
    ctx.fillStyle = '#228B22';
    for (const pipe of pipes) {
        // Top pipe
        ctx.fillRect(pipe.x, 0, GAME_CONFIG.pipeWidth, pipe.topHeight);
        
        // Bottom pipe
        ctx.fillRect(pipe.x, pipe.bottomY, GAME_CONFIG.pipeWidth, pipe.bottomHeight);
        
        // Pipe caps
        ctx.fillStyle = '#32CD32';
        ctx.fillRect(pipe.x - 5, pipe.topHeight - 20, GAME_CONFIG.pipeWidth + 10, 20);
        ctx.fillRect(pipe.x - 5, pipe.bottomY, GAME_CONFIG.pipeWidth + 10, 20);
        ctx.fillStyle = '#228B22';
    }
    
    // Draw bird (foreground)
    ctx.save();
    ctx.translate(bird.x + bird.width/2, bird.y + bird.height/2);
    ctx.rotate(bird.rotation);
    
    // Bird body
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(-bird.width/2, -bird.height/2, bird.width, bird.height);
    
    // Bird eye
    ctx.fillStyle = '#000';
    ctx.fillRect(-5, -8, 6, 6);
    ctx.fillStyle = '#FFF';
    ctx.fillRect(-4, -7, 2, 2);
    
    // Bird beak
    ctx.fillStyle = '#FFA500';
    ctx.fillRect(bird.width/2 - 5, -3, 8, 6);
    
    ctx.restore();
}

function drawClouds() {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    
    // Simple cloud shapes
    const clouds = [
        {x: 50, y: 80, size: 30},
        {x: 150, y: 120, size: 25},
        {x: 300, y: 60, size: 35},
        {x: 350, y: 100, size: 20}
    ];
    
    clouds.forEach(cloud => {
        ctx.beginPath();
        ctx.arc(cloud.x, cloud.y, cloud.size, 0, Math.PI * 2);
        ctx.arc(cloud.x + cloud.size * 0.8, cloud.y, cloud.size * 0.6, 0, Math.PI * 2);
        ctx.arc(cloud.x - cloud.size * 0.8, cloud.y, cloud.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Local storage functions
function saveHighScore() {
    localStorage.setItem('flappyBirdHighScore', highScore.toString());
}

function loadHighScore() {
    const saved = localStorage.getItem('flappyBirdHighScore');
    highScore = saved ? parseInt(saved) : 0;
    highScoreElement.textContent = highScore;
}

// PWA service worker registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(function(registration) {
            console.log('ServiceWorker registration successful');
        }, function(err) {
            console.log('ServiceWorker registration failed: ', err);
        });
    });
}
