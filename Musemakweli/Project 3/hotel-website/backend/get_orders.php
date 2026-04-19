<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

// Check if user is logged in
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Unauthorized. Please login first.',
        'orders' => []
    ]);
    exit;
}

try {
    // Fetch all orders from database
    $sql = "SELECT * FROM orders ORDER BY created_at DESC";
    $stmt = $pdo->prepare($sql);
    $stmt->execute();
    
    $orders = $stmt->fetchAll();
    
    echo json_encode([
        'success' => true,
        'message' => 'Orders retrieved successfully',
        'orders' => $orders,
        'count' => count($orders)
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database error: Unable to fetch orders',
        'orders' => []
    ]);
}
?>