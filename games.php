<?php
require_once 'includes/config.php';
require_once 'includes/auth.php';

// Load the games configuration
$games = include 'includes/games_config.php';
?>
<?php include 'includes/header.php'; ?>

<?php
// Animated background particles with random negative delays
$symbols = ['♻️', '🌿', '🗑️', '🌍', '🍃', '💚', '🌱'];
$leftPositions = [2, 8, 15, 22, 30, 38, 45, 52, 60, 68, 75, 82, 90, 96];
$durations = [22, 28, 25, 32, 24, 29, 26, 31, 23, 27, 33, 24, 30, 26];

foreach ($leftPositions as $i => $left) {
    $symbol = $symbols[array_rand($symbols)];
    $duration = $durations[$i];
    // Random negative delay between -$duration and 0 seconds
    $delay = -mt_rand(0, $duration);
    echo "<div class='particle' style='left: {$left}%; animation-duration: {$duration}s; animation-delay: {$delay}s;'>{$symbol}</div>\n";
}
?>
<!-- Page Header -->
<section style="text-align: center; margin-bottom: 2rem;">
    <h1 style="font-size: 2.5rem; color: var(--primary-dark);">🎮 Games Hub</h1>
    <p style="font-size: 1.2rem;">Choose a game, earn points, and become a waste management hero!</p>
</section>

<!-- Game Cards (Dynamically Generated) -->
<div class="game-hub-grid">
    <?php foreach ($games as $key => $game): ?>
    <div class="game-card glass-card">
        <div class="game-icon"><?= $game['icon'] ?></div>
        <h2><?= htmlspecialchars($game['name']) ?></h2>
        <p><?= htmlspecialchars($game['description']) ?></p>
        <div class="game-features">
            <?php foreach ($game['features'] as $feature): ?>
                <span><i class="fas fa-star"></i> <?= htmlspecialchars($feature) ?></span>
            <?php endforeach; ?>
        </div>
        <div style="margin-top: 1.5rem;">
            <a href="<?= BASE_URL ?>games/<?= $game['file'] ?>" class="btn">Play Now</a>
        </div>
    </div>
    <?php endforeach; ?>
</div>

<!-- Display User's Total Score (if logged in) -->
<?php if (isLoggedIn()): 
    $stmt = $pdo->prepare("SELECT total_score FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $total = $stmt->fetchColumn();
?>
    <div class="glass-card" style="margin-top: 2rem; text-align: center;">
        <h3>🌟 Your Total Points: <strong style="color: var(--primary-dark);"><?= number_format($total) ?></strong></h3>
        <p>Keep playing to climb the leaderboard!</p>
    </div>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>