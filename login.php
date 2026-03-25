<?php
require_once 'includes/config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];

    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? OR email = ?");
    $stmt->execute([$username, $username]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($password, $user['password'])) {
        $_SESSION['user_id'] = $user['id'];
        $_SESSION['username'] = $user['username'];
        $_SESSION['role'] = $user['role'];
        session_regenerate_id(true);
        header('Location: index.php');
        exit;
    } else {
        $error = "Invalid credentials.";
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
?>
<div class="form-container">
    <h2>Login</h2>
    <?php if (isset($error)): ?>
        <div class="error"><?= $error ?></div>
    <?php endif; ?>
    <?php if (isset($_SESSION['register_success'])): ?>
        <div class="success"><?= $_SESSION['register_success']; unset($_SESSION['register_success']); ?></div>
    <?php endif; ?>
    <form method="POST">
        <input type="text" name="username" placeholder="Username or Email" required>
        <input type="password" name="password" placeholder="Password" required>
        <button type="submit" class="btn">Login</button>
    </form>
    <p>Don't have an account? <a href="register.php">Register here</a></p>
</div>
<?php include 'includes/footer.php'; ?>