<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/db.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    
    // Validate input
    if (empty($data['sender_id']) || empty($data['receiver_id']) || empty($data['message'])) {
        echo json_encode(['success' => false, 'message' => 'All fields are required']);
        exit();
    }
    
    $sender_id = intval($data['sender_id']);
    $receiver_id = intval($data['receiver_id']);
    $message = htmlspecialchars(trim($data['message']));
    
    // Validate that sender_id and receiver_id are different
    if ($sender_id === $receiver_id) {
        echo json_encode(['success' => false, 'message' => 'Cannot send message to yourself']);
        exit();
    }
    
    // Validate message length
    if (strlen($message) === 0) {
        echo json_encode(['success' => false, 'message' => 'Message cannot be empty']);
        exit();
    }
    
    // Check if both users exist
    $stmt = $conn->prepare("SELECT id FROM users WHERE id = ? OR id = ?");
    $stmt->bind_param("ii", $sender_id, $receiver_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows < 2) {
        echo json_encode(['success' => false, 'message' => 'Invalid user IDs']);
        $stmt->close();
        exit();
    }
    $stmt->close();
    
    // Insert message
    $stmt = $conn->prepare("INSERT INTO messages (sender_id, receiver_id, message, created_at) VALUES (?, ?, ?, NOW())");
    $stmt->bind_param("iis", $sender_id, $receiver_id, $message);
    
    if ($stmt->execute()) {
        echo json_encode([
            'success' => true,
            'message' => 'Message sent successfully',
            'message_id' => $stmt->insert_id
        ]);
    } else {
        echo json_encode(['success' => false, 'message' => 'Failed to send message']);
    }
    
    $stmt->close();
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}

$conn->close();
?>
