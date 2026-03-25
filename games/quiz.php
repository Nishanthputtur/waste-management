<?php
require_once '../includes/config.php';
require_once '../includes/auth.php';
redirectIfNotLoggedIn();

$userId = $_SESSION['user_id'];
$stmt = $pdo->prepare("SELECT daily_score, last_played_date FROM users WHERE id = ?");
$stmt->execute([$userId]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);
$today = date('Y-m-d');
$dailyLimitReached = ($user['last_played_date'] === $today && $user['daily_score'] >= 10000);
?>
<?php include '../includes/header.php'; ?>

<style>
    /* ===== QUIZ CARD WITH INTEGRATED RING TIMER ===== */
    .quiz-wrapper {
        max-width: 900px;
        margin: 0 auto;
        padding: 1rem;
    }

    .question-card {
        position: relative;
        background: var(--glass);
        backdrop-filter: blur(12px);
        border: 2px solid rgba(46,125,50,0.2);
        border-radius: 32px;
        padding: 2rem 2rem 2rem 2rem;
        margin-bottom: 2rem;
        box-shadow: var(--shadow-lg);
        transition: all 0.3s;
        min-height: 200px;
    }

    .quiz-timer-ring {
        position: absolute;
        top: 1rem;
        right: 1rem;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 1.2rem;
        color: #2e7d32;
        box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        z-index: 10;
        border: 4px solid green;
        background: white;
    }

    @keyframes timerPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }

    .timer-low {
        animation: timerPulse 1s infinite;
    }

    .quiz-timer-ring::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background: conic-gradient(#2e7d32 0deg, #e0e0e0 0deg);
        mask: radial-gradient(transparent 75%, black 76%);
        -webkit-mask: radial-gradient(transparent 75%, black 76%);
        z-index: -1;
        transition: background 0.1s linear;
    }

    .timer-green::before {
        background: conic-gradient(#2e7d32 var(--progress, 0deg), #e0e0e0 0deg);
    }
    .timer-orange::before {
        background: conic-gradient(#f57c00 var(--progress, 0deg), #e0e0e0 0deg);
    }
    .timer-red::before {
        background: conic-gradient(#d32f2f var(--progress, 0deg), #e0e0e0 0deg);
    }

    .options-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 1.2rem;
        margin: 1.5rem 0;
    }

    .quiz-option-card {
        background: white;
        border: 2px solid transparent;
        border-radius: 20px;
        padding: 1.2rem 0.8rem;
        font-size: 1.1rem;
        font-weight: 500;
        color: var(--text-dark);
        cursor: pointer;
        transition: all 0.2s;
        box-shadow: var(--shadow-sm);
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        min-height: 80px;
    }
    .quiz-option-card:hover:not(.disabled) {
        transform: translateY(-4px);
        border-color: var(--primary-light);
        background: #f1f8e9;
        box-shadow: 0 8px 20px rgba(46,125,50,0.2);
    }
    .quiz-option-card.correct {
        background: #a5d6a5;
        border-color: #2e7d32;
        color: #1b5e20;
    }
    .quiz-option-card.wrong {
        background: #ef9a9a;
        border-color: #c62828;
        color: #8e0000;
    }
    .quiz-option-card.disabled {
        opacity: 0.7;
        cursor: not-allowed;
        pointer-events: none;
    }

    .progress-indicator {
        display: flex;
        justify-content: center;
        gap: 0.8rem;
        margin: 2rem 0 1rem;
    }
    .progress-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: rgba(0,0,0,0.2);
        transition: all 0.3s;
    }
    .progress-dot.active {
        background: var(--primary);
        transform: scale(1.3);
        box-shadow: 0 0 10px var(--primary-light);
    }
    .progress-dot.completed {
        background: var(--primary-light);
    }

    @media (max-width: 600px) {
        .options-grid {
            grid-template-columns: 1fr;
        }
        .question-card {
            padding-top: 4rem;
        }
        .quiz-timer-ring {
            width: 45px;
            height: 45px;
            font-size: 1rem;
        }
    }
</style>

<!-- Animated background particles -->
<?php
$symbols = ['♻️', '🌿', '🗑️', '🌍', '🍃', '💚', '🌱'];
$leftPositions = [2, 8, 15, 22, 30, 38, 45, 52, 60, 68, 75, 82, 90, 96];
$durations = [22, 28, 25, 32, 24, 29, 26, 31, 23, 27, 33, 24, 30, 26];
foreach ($leftPositions as $i => $left) {
    $symbol = $symbols[array_rand($symbols)];
    $duration = $durations[$i];
    $delay = -mt_rand(0, $duration);
    echo "<div class='particle' style='left: {$left}%; animation-duration: {$duration}s; animation-delay: {$delay}s;'>{$symbol}</div>\n";
}
?>

<canvas id="confetti-canvas" style="display: none;"></canvas>

<div class="quiz-wrapper">
    <h1 style="text-align: center; color: var(--primary-dark); margin-bottom: 0.5rem;">
        ⏱️ Timed Waste Quiz
    </h1>
    <p style="text-align: center; font-size: 1.2rem; margin-bottom: 2rem;">
        Answer 5 questions before time runs out!
    </p>

    <?php if ($dailyLimitReached): ?>
        <div class="daily-limit-card">
            <h3>⚠️ Daily Limit Reached</h3>
            <p style="font-size: 1.2rem;">You've earned 10000 points today. Come back tomorrow!</p>
            <a href="../games.php" class="btn" style="margin-top: 1rem;">🎮 Back to Games</a>
        </div>
    <?php else: ?>
        <div id="quiz-root"></div>
    <?php endif; ?>
</div>

<script>
    window.userId = <?= $userId ?>;
    window.dailyLimitReached = <?= $dailyLimitReached ? 'true' : 'false' ?>;
    window.BASE_URL = '<?= BASE_URL ?>';
</script>
<script src="<?= BASE_URL ?>assets/js/quiz.js"></script>

<?php include '../includes/footer.php'; ?>