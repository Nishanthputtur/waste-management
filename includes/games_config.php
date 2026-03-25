<?php
return [
    'segregation' => [
        'name' => 'Waste Segregation',
        'icon' => '🗑️🧩',
        'description' => 'Drag and drop waste items.',
        'features' => ['1 pt per item'],
        'file' => 'segregation.php',
        'js' => 'dragdrop.js',
        'points_per' => 1,
    ],
    'quiz' => [
        'name' => 'Timed Quiz',
        'icon' => '⏱️❓',
        'description' => 'Answer 5 questions.',
        'features' => ['20 seconds'],
        'file' => 'quiz.php',
        'js' => 'quiz.js',
        'points_per' => 1,
    ],
    'falling' => [
        'name' => 'Falling Waste',
        'icon' => '⬇️🗑️',
        'description' => 'Catch items in correct bins.',
        'features' => ['Move with arrows'],
        'file' => 'falling.php',
        'js' => 'falling.js',
        'points_per' => 10,
    ],
];