<?php
// Member 3: Read feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

try {
    $stmt = $pdo->prepare(
        'SELECT id, name, course, year_level, created_at
         FROM students
         ORDER BY name ASC'
    );
    $stmt->execute();
    $students = $stmt->fetchAll();
    respond(['success' => true, 'data' => $students], 200);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to fetch students'], 500);
}