<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Validate parameters
    if (empty($_GET['user_id']) || empty($_GET['other_user_id'])) {
        echo json_encode(['success' => false, 'message' => 'user_id and other_user_id are required']);
        exit();
    }
    
    $user_id = intval($_GET['user_id']);
    $other_user_id = intval($_GET['other_user_id']);
    
    // Fetch messages between two users
    $stmt = $conn->prepare("
        SELECT 
            id,
            sender_id,
            receiver_id,
            message,
            created_at,
            (SELECT username FROM users WHERE id = messages.sender_id) as sender_username,
            (SELECT username FROM users WHERE id = messages.receiver_id) as receiver_username
        FROM messages
        WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
        ORDER BY created_at ASC
    ");
    $stmt->bind_param("iiii", $user_id, $other_user_id, $other_user_id, $user_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    $messages = [];
    while ($row = $result->fetch_assoc()) {
        $messages[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'messages' => $messages
    ]);
    
    $stmt->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}

$conn->close();
?>
