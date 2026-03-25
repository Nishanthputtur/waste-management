<?php
require_once 'includes/config.php';
require_once 'includes/auth.php';

// Monthly top 10
$monthlyStmt = $pdo->query("SELECT username, monthly_score FROM users WHERE role='user' ORDER BY monthly_score DESC LIMIT 10");
$monthlyTop = $monthlyStmt->fetchAll(PDO::FETCH_ASSOC);

// All-time top 10
$totalStmt = $pdo->query("SELECT username, total_score FROM users WHERE role='user' ORDER BY total_score DESC LIMIT 10");
$totalTop = $totalStmt->fetchAll(PDO::FETCH_ASSOC);

// Current user's rank (monthly)
$userRank = null;
if (isLoggedIn()) {
    $stmt = $pdo->prepare("SELECT id, monthly_score FROM users WHERE role='user' ORDER BY monthly_score DESC");
    $stmt->execute();
    $rank = 1;
    foreach ($stmt->fetchAll() as $row) {
        if ($row['id'] == $_SESSION['user_id']) {
            $userRank = $rank;
            break;
        }
        $rank++;
    }
}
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
?></tr></tr>

<h1 style="text-align: center; color: var(--primary-dark); margin-bottom: 2rem;">🏆 Leaderboard</h1>

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
    <!-- MONTHLY TOP 10 -->
    <div class="glass-card">
        <h2 style="margin-bottom: 1.2rem;">📅 This Month</h2>
        <table class="leaderboard-table">
            <thead>
                <tr><th>Rank</th><th>User</th><th>Points</th></tr>
            </thead>
            <tbody>
                <?php foreach ($monthlyTop as $index => $user): ?>
                <tr>
                    <td><strong>#<?= $index+1 ?></strong></td>
                    <td><?= htmlspecialchars($user['username']) ?></td>
                    <td><?= $user['monthly_score'] ?></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
    <!-- ALL-TIME TOP 10 -->
    <div class="glass-card">
        <h2 style="margin-bottom: 1.2rem;">🏅 All Time</h2>
        <table class="leaderboard-table">
            <thead>
                <tr><th>Rank</th><th>User</th><th>Total Points</th></tr>
            </thead>
            <tbody>
                <?php foreach ($totalTop as $index => $user): ?>
                <tr>
                    <td><strong>#<?= $index+1 ?></strong></td>
                    <td><?= htmlspecialchars($user['username']) ?></td>
                    <td><?= $user['total_score'] ?></td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<!-- CURRENT USER RANK -->
<?php if (isLoggedIn() && $userRank): ?>
<div class="glass-card" style="margin-top: 2rem; text-align: center;">
    <h3>✨ Your Monthly Rank: <span style="color: var(--primary-dark);">#<?= $userRank ?></span></h3>
    <p>Keep playing to improve your position!</p>
</div>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>