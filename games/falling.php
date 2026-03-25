<?php
require_once '../includes/config.php';
require_once '../includes/auth.php';
redirectIfNotLoggedIn();

// Optional: hide header/footer for fullscreen feel
$fullscreen_game = true;

$userId = $_SESSION['user_id'];
$stmt = $pdo->prepare("SELECT daily_score, last_played_date FROM users WHERE id = ?");
$stmt->execute([$userId]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);
$today = date('Y-m-d');
$dailyLimitReached = ($user['last_played_date'] === $today && $user['daily_score'] >= 10000);
?>
<?php include '../includes/header.php'; ?>

<style>
    /* Full viewport, no scrollbars */
    html, body {
        height: 100%;
        margin: 0;
        padding: 0;
        overflow: hidden;
    }

    /* Fixed top-left: score */
    .game-score-top {
        position: fixed;
        top: 20px;
        left: 20px;
        background: var(--glass);
        backdrop-filter: blur(8px);
        padding: 0.8rem 1.5rem;
        border-radius: 50px;
        border: 1px solid var(--glass-border);
        box-shadow: var(--shadow-sm);
        font-weight: 600;
        z-index: 100;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .game-score-top span {
        color: var(--primary-dark);
        font-size: 1.4rem;
        margin-left: 0.3rem;
    }

    /* Fixed top-right: lives */
    .game-lives-top {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--glass);
        backdrop-filter: blur(8px);
        padding: 0.8rem 1.5rem;
        border-radius: 50px;
        border: 1px solid var(--glass-border);
        box-shadow: var(--shadow-sm);
        font-weight: 600;
        z-index: 100;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .game-lives-top .lives-count {
        color: var(--danger);
        font-size: 1.4rem;
        margin-left: 0.3rem;
    }

    /* Fixed top-center: title */
    .game-title {
        position: fixed;
        top: 20px;
        left: 42%;
        transform: translateX(-50%);
        color: var(--primary-dark);
        font-size: 1.8rem;
        font-weight: 600;
        margin: 0;
        white-space: nowrap;
        z-index: 100;
    }

    /* Fixed top-center: subtitle (below title) */
    .game-subtitle {
        position: fixed;
        top: 60px;
        left: 37%;
        transform: translateX(-50%);
        font-size: 1.2rem;
        color: #4a5a4a;
        margin: 0;
        white-space: nowrap;
        z-index: 100;
    }

    /* Hide old stats bar */
    .game-stats {
        display: none;
    }

    /* Hide header/footer if fullscreen flag is set */
    <?php if ($fullscreen_game): ?>
    header, footer {
        display: none;
    }
    <?php endif; ?>

    /* Main – used to push content down so it's not hidden under fixed elements */
    main {
        height: 100vh;
        padding: 120px 0 0 0; /* top padding to clear fixed title and subtitle */
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        align-items: center;    /* horizontal centering for children */
    }

    /* Wrapper that centers canvas horizontally */
    .canvas-wrapper {
        width: 100%;
        display: flex;
        justify-content: center;
    }

    /* Canvas sizing */
    #gameCanvas {
        max-width: 90vw;
        max-height: calc(100vh - 140px); /* leave space for top elements */
        width: auto;
        height: auto;
        display: block;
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

<!-- Fixed UI Elements -->
<div class="game-score-top">
    🏆 Score: <span id="scoreDisplay">0</span>
</div>
<div class="game-lives-top">
    ❤️ Lives: <span class="lives-count" id="mistakesDisplay">0</span>/6
</div>
<div class="game-title">⬇️ Falling Waste</div>
<div class="game-subtitle">Move the falling items into the correct bins!</div>

<?php if ($dailyLimitReached): ?>
    <div class="glass-card" style="background: #ffccbc; text-align: center; max-width: 600px; margin: 0 auto;">
        <h3>⚠️ Daily Limit Reached</h3>
        <p style="font-size: 1.2rem;">You've earned 10000 points today. Come back tomorrow!</p>
        <a href="<?= BASE_URL ?>games.php" class="btn" style="margin-top: 1rem;">🎮 Back to Games</a>
    </div>
<?php else: ?>
    <!-- Canvas wrapper (centers canvas horizontally) -->
    <div class="canvas-wrapper">
        <canvas id="gameCanvas" width="600" height="500"></canvas>
    </div>
<?php endif; ?>

<script>
    window.userId = <?= $userId ?>;
    window.dailyLimitReached = <?= $dailyLimitReached ? 'true' : 'false' ?>;
    window.BASE_URL = '<?= BASE_URL ?>';
</script>
<script src="<?= BASE_URL ?>assets/js/falling.js"></script>

<?php include '../includes/footer.php'; ?>