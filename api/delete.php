<?php
// Member 5: Delete feature
require_once '../config/db.php';

// Allow DELETE (or POST as a fallback) only.
if (!in_array($_SERVER['REQUEST_METHOD'], ['DELETE', 'POST'], true)) {
    respond(['success' => false, 'message' => 'Method not allowed'], 405);
}

// Read the id from the JSON body, falling back to ?id=
$input = getJsonInput();
$id = $input['id'] ?? ($_GET['id'] ?? null);

// Validate: must be a positive integer.
$id = filter_var($id, FILTER_VALIDATE_INT);
if ($id === false || $id < 1) {
    respond(['success' => false, 'message' => 'A valid student id is required'], 400);
}

try {
    $stmt = $pdo->prepare('DELETE FROM students WHERE id = :id');
    $stmt->execute([':id' => $id]);

    if ($stmt->rowCount() === 0) {
        respond(['success' => false, 'message' => 'Student not found'], 404);
    }

    respond(['success' => true, 'message' => 'Student deleted']);
} catch (PDOException $e) {
    respond(['success' => false, 'message' => 'Failed to delete student'], 500);
}