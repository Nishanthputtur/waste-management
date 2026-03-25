<?php
require_once '../includes/config.php';
require_once '../includes/auth.php';

// Enable error reporting for debugging (remove in production)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header('Content-Type: application/json');

if (!isLoggedIn()) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

$userId = $_SESSION['user_id'];
$score = intval($_POST['score'] ?? 0);
$game = $_POST['game'] ?? '';

if ($score <= 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid score']);
    exit;
}

// Load allowed games from config (if exists) or use hardcoded fallback
$games_config_path = __DIR__ . '/../includes/games_config.php';
if (file_exists($games_config_path)) {
    $games_config = include $games_config_path;
    $allowed_games = array_keys($games_config);
} else {
    // Fallback for backward compatibility
    $allowed_games = ['segregation', 'quiz', 'falling'];
}

if (!in_array($game, $allowed_games)) {
    echo json_encode(['success' => false, 'message' => 'Invalid game type']);
    exit;
}

// Get current user data
$stmt = $pdo->prepare("SELECT daily_score, last_played_date, monthly_score, total_score FROM users WHERE id = ?");
$stmt->execute([$userId]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$user) {
    echo json_encode(['success' => false, 'message' => 'User not found']);
    exit;
}

$today = date('Y-m-d');

// Reset daily score if new day
if ($user['last_played_date'] !== $today) {
    $dailyScore = 0;
    $lastPlayed = $today;
} else {
    $dailyScore = $user['daily_score'];
    $lastPlayed = $user['last_played_date'];
}

// Check daily limit (10000)
if ($dailyScore + $score > 10000) {
    echo json_encode(['success' => false, 'message' => 'Daily limit reached (max 10000 points)']);
    exit;
}

// Update totals
$newDaily = $dailyScore + $score;
$newMonthly = $user['monthly_score'] + $score;
$newTotal = $user['total_score'] + $score;

$update = $pdo->prepare("UPDATE users SET daily_score = ?, monthly_score = ?, total_score = ?, last_played_date = ? WHERE id = ?");
$update->execute([$newDaily, $newMonthly, $newTotal, $today, $userId]);

// Insert score record
$insert = $pdo->prepare("INSERT INTO scores (user_id, score, game_type) VALUES (?, ?, ?)");
$insert->execute([$userId, $score, $game]);

echo json_encode(['success' => true, 'daily' => $newDaily, 'limit' => ($newDaily >= 10000)]);
exit;