<?php
// Member 4: Update feature
require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

$input = getJsonInput();
$idRaw = $input['id'] ?? null;
$id = is_bool($idRaw) ? false : filter_var($idRaw, FILTER_VALIDATE_INT);
$name = trim((string)($input['name'] ?? ''));
$course = trim((string)($input['course'] ?? ''));
$yearRaw = $input['year_level'] ?? null;
$year = is_bool($yearRaw) ? false : filter_var($yearRaw, FILTER_VALIDATE_INT);

if ($id === false || $id <= 0 || $name === '' || $course === '' || $year === false || $year < 1 || $year > 5) {
    respond([
        'success' => false,
        'message' => 'Valid id, name, course, and year level (1-5) are required',
    ], 400);
}

try {
    // Check existence before UPDATE because unchanged values produce rowCount() === 0.
    $check = $pdo->prepare('SELECT id FROM students WHERE id = ?');
    $check->execute([$id]);
    if (!$check->fetch()) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    $stmt = $pdo->prepare('UPDATE students SET name = ?, course = ?, year_level = ? WHERE id = ?');
    $stmt->execute([$name, $course, $year, $id]);
    respond(['success' => true], 200);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to update student'], 500);
}