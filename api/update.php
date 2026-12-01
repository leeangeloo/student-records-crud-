<?php
// Member 4: Update feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$id = (int)($input['id'] ?? 0);
$name = trim((string)($input['name'] ?? ''));
$course = trim((string)($input['course'] ?? ''));
$year = (int)($input['year_level'] ?? 0);

$stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
$stmt->execute([$name, $course, $year, $id]);
respond(['success' => true], 200);