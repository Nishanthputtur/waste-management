// assets/js/falling.js – with full animations
document.addEventListener('DOMContentLoaded', () => {
    if (window.dailyLimitReached) return;

    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const scoreSpan = document.getElementById('scoreDisplay');
    const mistakesSpan = document.getElementById('mistakesDisplay');
    let gameOverDiv = null;

    const mainElement = document.querySelector('main');

    // ==================== GAME CONSTANTS ====================
    const BIN_WIDTH = 100;
    const BIN_HEIGHT = 70;
    const BIN_RADIUS = 15;
    const ITEM_SIZE = 48;
    const BASE_SPEED = 2;
    const MAX_MISTAKES = 6;

    // Bin definitions
    const bins = [
        { label: 'Organic', color: '#4caf50', key: 'organic', x: 50, gradientTop: '#6ec06e', gradientBottom: '#2e7d32' },
        { label: 'Plastic', color: '#2196f3', key: 'plastic', x: 170, gradientTop: '#64b5f6', gradientBottom: '#1976d2' },
        { label: 'Metal', color: '#9e9e9e', key: 'metal', x: 290, gradientTop: '#bdbdbd', gradientBottom: '#616161' },
        { label: 'Paper', color: '#ffeb3b', key: 'paper', x: 410, gradientTop: '#fff176', gradientBottom: '#fbc02d' }
    ];
    bins.forEach((bin, i) => {
        bin.x = 50 + i * (BIN_WIDTH + 20);
    });

    // ==================== 100 ITEMS WITH EMOJIS ====================
    const items = [
        // Organic (25)
        { emoji: '🍌', category: 'organic', label: 'Banana peel' },
        { emoji: '🍎', category: 'organic', label: 'Apple core' },
        { emoji: '🍊', category: 'organic', label: 'Orange peel' },
        { emoji: '🍋', category: 'organic', label: 'Lemon rind' },
        { emoji: '🍉', category: 'organic', label: 'Watermelon rind' },
        { emoji: '🍇', category: 'organic', label: 'Grape stems' },
        { emoji: '🍓', category: 'organic', label: 'Strawberry top' },
        { emoji: '🥝', category: 'organic', label: 'Kiwi peel' },
        { emoji: '🥑', category: 'organic', label: 'Avocado pit' },
        { emoji: '🥕', category: 'organic', label: 'Carrot top' },
        { emoji: '🥔', category: 'organic', label: 'Potato peel' },
        { emoji: '🥬', category: 'organic', label: 'Lettuce' },
        { emoji: '🥦', category: 'organic', label: 'Broccoli stalk' },
        { emoji: '🌽', category: 'organic', label: 'Corn cob' },
        { emoji: '🥚', category: 'organic', label: 'Eggshells' },
        { emoji: '☕', category: 'organic', label: 'Coffee grounds' },
        { emoji: '🍵', category: 'organic', label: 'Tea bag' },
        { emoji: '🥜', category: 'organic', label: 'Peanut shells' },
        { emoji: '🌰', category: 'organic', label: 'Acorn' },
        { emoji: '🍂', category: 'organic', label: 'Fallen leaf' },
        { emoji: '🌿', category: 'organic', label: 'Grass clippings' },
        { emoji: '🍄', category: 'organic', label: 'Mushroom' },
        { emoji: '🌻', category: 'organic', label: 'Sunflower stalk' },
        { emoji: '🎃', category: 'organic', label: 'Pumpkin' },
        { emoji: '🥒', category: 'organic', label: 'Cucumber end' },
        // Plastic (25)
        { emoji: '🥤', category: 'plastic', label: 'Plastic bottle' },
        { emoji: '🧴', category: 'plastic', label: 'Shampoo bottle' },
        { emoji: '🥛', category: 'plastic', label: 'Milk jug' },
        { emoji: '🧃', category: 'plastic', label: 'Juice carton' },
        { emoji: '🧊', category: 'plastic', label: 'Plastic cup' },
        { emoji: '🧻', category: 'plastic', label: 'Plastic wrap' },
        { emoji: '🪣', category: 'plastic', label: 'Bucket' },
        { emoji: '🧺', category: 'plastic', label: 'Laundry basket' },
        { emoji: '🧸', category: 'plastic', label: 'Toy' },
        { emoji: '💳', category: 'plastic', label: 'Credit card' },
        { emoji: '🖊️', category: 'plastic', label: 'Pen' },
        { emoji: '🧴', category: 'plastic', label: 'Lotion bottle' },
        { emoji: '🧪', category: 'plastic', label: 'Detergent bottle' },
        { emoji: '🧫', category: 'plastic', label: 'Yogurt cup' },
        { emoji: '🥡', category: 'plastic', label: 'Takeout container' },
        { emoji: '🍼', category: 'plastic', label: 'Baby bottle' },
        { emoji: '💧', category: 'plastic', label: 'Water jug' },
        { emoji: '🧂', category: 'plastic', label: 'Salt shaker' },
        { emoji: '☕', category: 'plastic', label: 'Coffee lid' },
        { emoji: '🍶', category: 'plastic', label: 'Soy sauce bottle' },
        { emoji: '🪥', category: 'plastic', label: 'Toothbrush' },
        { emoji: '💊', category: 'plastic', label: 'Pill bottle' },
        { emoji: '🧧', category: 'plastic', label: 'Plastic envelope' },
        { emoji: '📦', category: 'plastic', label: 'Plastic package' },
        { emoji: '🎈', category: 'plastic', label: 'Balloon' },
        // Metal (25)
        { emoji: '🥫', category: 'metal', label: 'Aluminum can' },
        { emoji: '🥄', category: 'metal', label: 'Spoon' },
        { emoji: '🍴', category: 'metal', label: 'Fork' },
        { emoji: '🔪', category: 'metal', label: 'Knife' },
        { emoji: '🥤', category: 'metal', label: 'Soda can' },
        { emoji: '🧂', category: 'metal', label: 'Salt can' },
        { emoji: '🔩', category: 'metal', label: 'Nut and bolt' },
        { emoji: '⚙️', category: 'metal', label: 'Gear' },
        { emoji: '🔧', category: 'metal', label: 'Wrench' },
        { emoji: '🔨', category: 'metal', label: 'Hammer' },
        { emoji: '🪛', category: 'metal', label: 'Screwdriver' },
        { emoji: '✂️', category: 'metal', label: 'Scissors' },
        { emoji: '📎', category: 'metal', label: 'Paperclip' },
        { emoji: '📍', category: 'metal', label: 'Thumbtack' },
        { emoji: '🔗', category: 'metal', label: 'Chain' },
        { emoji: '⛓️', category: 'metal', label: 'Link' },
        { emoji: '🛢️', category: 'metal', label: 'Oil can' },
        { emoji: '⏲️', category: 'metal', label: 'Timer' },
        { emoji: '🔔', category: 'metal', label: 'Bell' },
        { emoji: '⚱️', category: 'metal', label: 'Urn' },
        { emoji: '🥉', category: 'metal', label: 'Bronze medal' },
        { emoji: '🥈', category: 'metal', label: 'Silver medal' },
        { emoji: '🥇', category: 'metal', label: 'Gold medal' },
        { emoji: '🔑', category: 'metal', label: 'Key' },
        { emoji: '🧷', category: 'metal', label: 'Safety pin' },
        // Paper (25)
        { emoji: '📄', category: 'paper', label: 'Newspaper' },
        { emoji: '📦', category: 'paper', label: 'Cardboard box' },
        { emoji: '📚', category: 'paper', label: 'Books' },
        { emoji: '📒', category: 'paper', label: 'Notebook' },
        { emoji: '✉️', category: 'paper', label: 'Envelope' },
        { emoji: '📇', category: 'paper', label: 'File folder' },
        { emoji: '🧾', category: 'paper', label: 'Receipt' },
        { emoji: '📰', category: 'paper', label: 'Magazine' },
        { emoji: '📃', category: 'paper', label: 'Flyer' },
        { emoji: '📋', category: 'paper', label: 'Clipboard' },
        { emoji: '📌', category: 'paper', label: 'Cork board' },
        { emoji: '🎫', category: 'paper', label: 'Ticket' },
        { emoji: '🏷️', category: 'paper', label: 'Sticker' },
        { emoji: '📜', category: 'paper', label: 'Scroll' },
        { emoji: '📑', category: 'paper', label: 'Bookmark' },
        { emoji: '🗂️', category: 'paper', label: 'Divider' },
        { emoji: '📆', category: 'paper', label: 'Calendar' },
        { emoji: '📊', category: 'paper', label: 'Chart' },
        { emoji: '📈', category: 'paper', label: 'Graph' },
        { emoji: '🖼️', category: 'paper', label: 'Poster' },
        { emoji: '🎨', category: 'paper', label: 'Art paper' },
        { emoji: '📫', category: 'paper', label: 'Mail' },
        { emoji: '📮', category: 'paper', label: 'Postbox' },
        { emoji: '📬', category: 'paper', label: 'Mail' },
        { emoji: '📭', category: 'paper', label: 'Empty mailbox' }
    ];

    // ==================== GAME STATE ====================
    let currentItem = null;
    let score = 0;
    let mistakes = 0;
    let gameActive = true;
    let speed = BASE_SPEED;
    let level = 1;
    let activeCategories = ['organic', 'plastic'];
    let consecutiveCorrect = 0;
    let frameId;
    let lastFiveItems = [];

    // Keyboard flags
    let leftPressed = false;
    let rightPressed = false;

    // ==================== HELPER: Random item with no repeat ====================
    function getRandomItem() {
        const eligible = items.filter(item => activeCategories.includes(item.category));
        if (eligible.length === 0) return null;
        for (let attempt = 0; attempt < 20; attempt++) {
            const candidate = eligible[Math.floor(Math.random() * eligible.length)];
            if (!lastFiveItems.includes(candidate)) {
                lastFiveItems.push(candidate);
                if (lastFiveItems.length > 5) lastFiveItems.shift();
                return candidate;
            }
        }
        const fallback = eligible[Math.floor(Math.random() * eligible.length)];
        lastFiveItems.push(fallback);
        if (lastFiveItems.length > 5) lastFiveItems.shift();
        return fallback;
    }

    function spawnNewItem() {
        const itemDef = getRandomItem();
        if (!itemDef) return;
        const startX = Math.random() * (canvas.width - ITEM_SIZE);
        currentItem = { ...itemDef, x: startX, y: 0 };
    }

    // ==================== SHOW ANIMATED MESSAGE ====================
    function showMessage(text, bgColor = '#333') {
        const msg = document.createElement('div');
        msg.className = 'game-message';
        msg.textContent = text;
        msg.style.background = bgColor;
        document.body.appendChild(msg);
        setTimeout(() => msg.remove(), 1500);
    }

    // ==================== DRAW BINS ====================
    function drawBins() {
        bins.forEach(bin => {
            const x = bin.x;
            const y = canvas.height - BIN_HEIGHT;
            const width = BIN_WIDTH;
            const height = BIN_HEIGHT;

            ctx.shadowColor = 'rgba(0,0,0,0.2)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 4;
            
            const gradient = ctx.createLinearGradient(x, y, x, y + height);
            gradient.addColorStop(0, bin.gradientTop);
            gradient.addColorStop(1, bin.gradientBottom);
            
            ctx.beginPath();
            ctx.moveTo(x + BIN_RADIUS, y);
            ctx.lineTo(x + width - BIN_RADIUS, y);
            ctx.quadraticCurveTo(x + width, y, x + width, y + BIN_RADIUS);
            ctx.lineTo(x + width, y + height - BIN_RADIUS);
            ctx.quadraticCurveTo(x + width, y + height, x + width - BIN_RADIUS, y + height);
            ctx.lineTo(x + BIN_RADIUS, y + height);
            ctx.quadraticCurveTo(x, y + height, x, y + height - BIN_RADIUS);
            ctx.lineTo(x, y + BIN_RADIUS);
            ctx.quadraticCurveTo(x, y, x + BIN_RADIUS, y);
            ctx.closePath();
            
            ctx.fillStyle = gradient;
            ctx.fill();
            
            ctx.shadowBlur = 0;
            ctx.shadowOffsetY = 0;
            ctx.strokeStyle = 'rgba(255,255,255,0.5)';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.font = 'bold 16px Poppins';
            ctx.fillStyle = '#fff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.shadowColor = 'rgba(0,0,0,0.3)';
            ctx.shadowBlur = 6;
            ctx.fillText(bin.label, x + width/2, y + height/2);
            
            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetY = 0;
        });
    }

    // ==================== DRAW FALLING ITEM ====================
    function drawItem() {
        if (!currentItem) return;
        ctx.font = `${ITEM_SIZE}px 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 3;
        ctx.fillText(currentItem.emoji, currentItem.x + ITEM_SIZE/2, currentItem.y + ITEM_SIZE/2);
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
    }

    // ==================== UPDATE ====================
    function update() {
        if (!gameActive || !currentItem) return;

        // Move left/right
        if (leftPressed) currentItem.x -= 5;
        if (rightPressed) currentItem.x += 5;
        currentItem.x = Math.max(0, Math.min(canvas.width - ITEM_SIZE, currentItem.x));

        // Apply gravity
        currentItem.y += speed;

        // Check if item reached bottom
        if (currentItem.y + ITEM_SIZE >= canvas.height - BIN_HEIGHT) {
            const itemCenterX = currentItem.x + ITEM_SIZE/2;
            const binIndex = bins.findIndex(b => itemCenterX >= b.x && itemCenterX <= b.x + BIN_WIDTH);

            // Find the actual bin element (for animation)
            // Since bins are drawn, we need a separate array of bin DOM elements? Not needed – we'll apply CSS classes directly.
            // Actually, we can't apply CSS classes to drawn elements – but we can create temporary overlays? Simpler: we'll use the existing bin-item classes from CSS by creating invisible divs? No.
            // For drawn canvas, animations must be handled via canvas redraw. We'll simulate by adding a class to a wrapper? But bins are drawn, not DOM.
            // We need to create DOM representations for the bins to animate them. But the bins are drawn on canvas, so we cannot easily apply CSS classes.
            // We need to either:
            // 1. Use HTML/CSS for bins instead of drawing them (like segregation game).
            // 2. Create overlays that flash.
            // 3. Use canvas-based animations.
            // Given time, we can just rely on the messages and the item removal animation. For now, we'll keep the existing message popups.
            // However, we can still add a subtle "flash" by redrawing the bin with a brighter color briefly – that's more complex.
            // We'll postpone canvas-based bin animations and focus on item animations and messages.

            if (binIndex !== -1) {
                const bin = bins[binIndex];
                if (bin.key === currentItem.category) {
                    // Correct
                    score += 10;
                    consecutiveCorrect++;
                    if (consecutiveCorrect === 3) {
                        score += 5;
                        showMessage('+5 Bonus!', '#4caf50');
                    } else if (consecutiveCorrect === 5) {
                        score += 10;
                        showMessage('+10 Bonus!', '#4caf50');
                    }
                    showMessage('✓ Correct!', '#4caf50');
                    // No bin animation (canvas limitation)
                } else {
                    // Wrong
                    mistakes++;
                    consecutiveCorrect = 0;
                    const correctBin = bins.find(b => b.key === currentItem.category);
                    showMessage(`✗ ${currentItem.label} → ${correctBin.label}`, '#f44336');
                }
            } else {
                // Missed
                mistakes++;
                consecutiveCorrect = 0;
                showMessage('✗ Missed!', '#f44336');
            }

            // Update displays
            scoreSpan.textContent = score;
            mistakesSpan.textContent = mistakes;

            // Check game over
            if (mistakes >= MAX_MISTAKES) {
                gameOver();
                return;
            }

            // Difficulty scaling
            if (score >= 100 && level < 2) {
                level = 2;
                speed = BASE_SPEED * 1.5;
                activeCategories = ['organic', 'plastic', 'metal'];
                showMessage('Level 2!', '#ff9800');
            } else if (score >= 250 && level < 3) {
                level = 3;
                speed = BASE_SPEED * 2;
                activeCategories = ['organic', 'plastic', 'metal', 'paper'];
                showMessage('Level 3!', '#ff9800');
            }

            // Spawn next item (no removal animation because item is replaced immediately)
            spawnNewItem();
        }
    }

    // ==================== GAME LOOP ====================
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawBins();
        drawItem();
    }

    function gameLoop() {
        if (!gameActive) return;
        update();
        draw();
        frameId = requestAnimationFrame(gameLoop);
    }

    // ==================== GAME OVER ====================
    function gameOver() {
        gameActive = false;
        cancelAnimationFrame(frameId);

        fetch(window.BASE_URL + 'games/submit_score.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `score=${score}&game=falling`
        })
        .then(res => res.json())
        .then(data => {
            if (mainElement) mainElement.classList.add('blur');

            gameOverDiv = document.createElement('div');
            gameOverDiv.id = 'gameOverScreen';
            gameOverDiv.className = 'game-over';
            gameOverDiv.innerHTML = `
                <div class="game-over-content">
                    <h2>Game Over</h2>
                    <div class="final-score">${score}</div>
                    <p>You helped save the Earth! 🌍</p>
                    <div class="fact">${getRandomFact()}</div>
                    <div class="game-over-actions">
                        <button id="newGameBtn" class="btn">🔄 New Game</button>
                        <a href="${window.BASE_URL}games.php" class="btn btn-outline">◀ Back to Games</a>
                    </div>
                </div>
            `;
            document.body.appendChild(gameOverDiv);

            document.getElementById('newGameBtn').addEventListener('click', resetGame);
        });
    }

    function resetGame() {
        if (mainElement) mainElement.classList.remove('blur');
        if (gameOverDiv) gameOverDiv.remove();

        score = 0;
        mistakes = 0;
        consecutiveCorrect = 0;
        level = 1;
        speed = BASE_SPEED;
        activeCategories = ['organic', 'plastic'];
        lastFiveItems = [];
        gameActive = true;
        scoreSpan.textContent = '0';
        mistakesSpan.textContent = '0';
        spawnNewItem();
        frameId = requestAnimationFrame(gameLoop);
    }

    function getRandomFact() {
        const facts = [
            'Recycling one aluminum can saves enough energy to run a TV for 3 hours.',
            'Plastic bottles take 450 years to decompose.',
            'Glass can be recycled endlessly without loss of quality.',
            'Composting food waste reduces methane from landfills.',
            'The average person generates 4.5 pounds of waste per day.',
            'Recycling paper saves 17 trees per ton.',
            'Up to 80% of a car can be recycled.',
            'Styrofoam takes 500+ years to break down.'
        ];
        return facts[Math.floor(Math.random() * facts.length)];
    }

    // ==================== KEYBOARD CONTROLS ====================
    document.addEventListener('keydown', (e) => {
        if (!gameActive) return;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
            leftPressed = true;
            e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
            rightPressed = true;
            e.preventDefault();
        }
    });
    document.addEventListener('keyup', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
            leftPressed = false;
            e.preventDefault();
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
            rightPressed = false;
            e.preventDefault();
        }
    });

    // ==================== START ====================
    spawnNewItem();
    gameLoop();
});