<?php
// Member 2: Create feature
require_once '../config/db.php';

// Allow POST requests only.
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond([
        'success' => false,
        'message' => 'Method not allowed'
    ], 405);
}

// Read JSON input.
$data = getJsonInput();

// Get student information.
$name = trim($data['name'] ?? '');
$course = trim($data['course'] ?? '');
$year_level = $data['year_level'] ?? null;

// Validate name and course.
if ($name === '' || $course === '') {
    respond([
        'success' => false,
        'message' => 'Name and course are required'
    ], 400);
}

// Validate year level (must be an integer from 1 to 5).
if (
    filter_var($year_level, FILTER_VALIDATE_INT) === false ||
    $year_level < 1 ||
    $year_level > 5
) {
    respond([
        'success' => false,
        'message' => 'Year level must be an integer between 1 and 5'
    ], 400);
}

try {
    // Insert student using a prepared statement.
    $sql = "INSERT INTO students (name, course, year_level)
            VALUES (:name, :course, :year_level)";

    $stmt = $pdo->prepare($sql);

    $stmt->execute([
        ':name' => $name,
        ':course' => $course,
        ':year_level' => $year_level
    ]);

    // Return successful response.
    respond([
        'success' => true,
        'id' => $pdo->lastInsertId(),
        'message' => 'Student created successfully'
    ], 201);

} catch (PDOException $e) {
    respond([
        'success' => false,
        'message' => 'Failed to create student'
    ], 500);
}
