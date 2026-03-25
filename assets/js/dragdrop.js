document.addEventListener('DOMContentLoaded', function() {
    if (window.dailyLimitReached) return;

    const wasteGrid = document.getElementById('waste-grid');
    const binItems = document.querySelectorAll('.bin-item');
    const resetBtn = document.getElementById('reset-game');
    const scoreMsg = document.getElementById('score-message');
    const scoreSpan = document.getElementById('current-score');
    
    let correctDrops = 0;
    let gameActive = true;
    const TOTAL_ITEMS = 5;

    function shuffleArray(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function getRandomWasteItems(count = TOTAL_ITEMS) {
        const shuffled = shuffleArray([...window.wasteItems]);
        return shuffled.slice(0, count);
    }

    function renderWasteItems(items) {
        wasteGrid.innerHTML = items.map(item => `
            <div class="waste-item" draggable="true" data-type="${item.type}">
                <span class="waste-emoji">${item.emoji}</span>
                <span class="waste-label">${item.label}</span>
            </div>
        `).join('');
        attachDragListeners();
    }

    function startConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        canvas.style.display = 'block';
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const particles = [];
        for (let i = 0; i < 100; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height * 0.2,
                size: Math.random() * 5 + 2,
                speedY: Math.random() * 3 + 2,
                speedX: Math.random() * 2 - 1,
                color: `hsl(${Math.random() * 60 + 30}, 80%, 60%)`
            });
        }
        
        function draw() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let stillFalling = false;
            particles.forEach(p => {
                p.y += p.speedY;
                p.x += p.speedX;
                if (p.y < canvas.height) stillFalling = true;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.fill();
            });
            if (stillFalling) {
                requestAnimationFrame(draw);
            } else {
                canvas.style.display = 'none';
            }
        }
        draw();
    }

    function submitScore() {
        if (correctDrops === 0) {
            scoreMsg.innerHTML = '<span style="color: #c62828;">❌ No points earned.</span>';
            return;
        }
        const points = correctDrops;
        fetch(window.BASE_URL + 'games/submit_score.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `score=${points}&game=segregation`
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                scoreMsg.innerHTML = `<span style="color: #2e7d32; font-weight: 700;">✔️ You earned ${points} points! Daily: ${data.daily}/10000</span>`;
                if (data.limit) {
                    gameActive = false;
                }
            } else {
                scoreMsg.innerHTML = `<span style="color: #c62828;">❌ ${data.message}</span>`;
            }
        })
        .catch(() => {
            scoreMsg.innerHTML = '<span style="color: #c62828;">❌ Error submitting score.</span>';
        });
    }

    function handleDragStart(e) {
        this.classList.add('dragging');
        e.dataTransfer.setData('text/plain', this.dataset.type);
        e.dataTransfer.effectAllowed = 'copy';
    }

    function handleDragEnd(e) {
        this.classList.remove('dragging');
    }

    binItems.forEach(bin => {
        bin.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'copy';
            this.style.transform = 'translateY(-6px) scale(1.03)';
        });

        bin.addEventListener('dragleave', function(e) {
            this.style.transform = 'translateY(0) scale(1)';
        });

        bin.addEventListener('drop', function(e) {
            if (!gameActive) return;
            e.preventDefault();
            this.style.transform = 'translateY(0) scale(1)';
            
            const wasteType = e.dataTransfer.getData('text/plain');
            const binType = this.dataset.accept;
            const draggedItem = document.querySelector(`.waste-item[draggable="true"][data-type="${wasteType}"]`);
            if (!draggedItem) return;

            if (wasteType === binType) {
                this.classList.add('bin-success');
                setTimeout(() => this.classList.remove('bin-success'), 300);
                
                draggedItem.classList.add('waste-remove');
                setTimeout(() => {
                    draggedItem.remove();
                    correctDrops++;
                    updateScore();
                    
                    if (document.querySelectorAll('.waste-item[draggable="true"]').length === 0) {
                        startConfetti();
                        scoreMsg.innerHTML = '<span style="color: #2e7d32;">🎉 Perfect! All waste segregated correctly!</span>';
                        submitScore();
                    }
                }, 150);
            } else {
                this.classList.add('bin-error');
                setTimeout(() => this.classList.remove('bin-error'), 300);
                
                draggedItem.classList.add('waste-remove');
                setTimeout(() => {
                    draggedItem.remove();
                    if (document.querySelectorAll('.waste-item[draggable="true"]').length === 0) {
                        scoreMsg.innerHTML = '<span style="color: #c62828;">😓 No items left. Score submitted.</span>';
                        submitScore();
                    }
                }, 150);
            }
        });
    });

    function updateScore() {
        if (scoreSpan) {
            scoreSpan.textContent = correctDrops;
        }
    }

    function resetGame() {
        correctDrops = 0;
        gameActive = true;
        updateScore();
        scoreMsg.innerHTML = '';
        const newItems = getRandomWasteItems(TOTAL_ITEMS);
        renderWasteItems(newItems);
    }

    function attachDragListeners() {
        const wasteItems = document.querySelectorAll('.waste-item[draggable="true"]');
        wasteItems.forEach(item => {
            item.addEventListener('dragstart', handleDragStart);
            item.addEventListener('dragend', handleDragEnd);
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', resetGame);
    }

    const initialItems = getRandomWasteItems(TOTAL_ITEMS);
    renderWasteItems(initialItems);
    updateScore();
});