<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// Get JSON data from request
$jsonData = file_get_contents('php://input');
$data = json_decode($jsonData, true);

// Validate required fields
if (!$data) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid data received'
    ]);
    exit;
}

// Check if all required fields are present
$required_fields = ['full_name', 'email', 'phone', 'menu_item', 'address', 'order_date'];
$missing_fields = [];

foreach ($required_fields as $field) {
    if (!isset($data[$field]) || empty(trim($data[$field]))) {
        $missing_fields[] = $field;
    }
}

if (!empty($missing_fields)) {
    echo json_encode([
        'success' => false,
        'message' => 'Missing required fields: ' . implode(', ', $missing_fields)
    ]);
    exit;
}

// Sanitize input data
$full_name = htmlspecialchars(trim($data['full_name']));
$email = filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars(trim($data['phone']));
$menu_item = htmlspecialchars(trim($data['menu_item']));
$address = htmlspecialchars(trim($data['address']));
$order_date = htmlspecialchars(trim($data['order_date']));

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid email format'
    ]);
    exit;
}

// Validate date format
if (!strtotime($order_date)) {
    echo json_encode([
        'success' => false,
        'message' => 'Invalid date format'
    ]);
    exit;
}

try {
    // Prepare SQL statement
    $sql = "INSERT INTO orders (full_name, email, phone, menu_item, address, order_date, created_at) 
            VALUES (:full_name, :email, :phone, :menu_item, :address, :order_date, NOW())";
    
    $stmt = $pdo->prepare($sql);
    
    // Execute with parameters
    $stmt->execute([
        ':full_name' => $full_name,
        ':email' => $email,
        ':phone' => $phone,
        ':menu_item' => $menu_item,
        ':address' => $address,
        ':order_date' => $order_date
    ]);
    
    // Get the inserted ID
    $order_id = $pdo->lastInsertId();
    
    echo json_encode([
        'success' => true,
        'message' => 'Order placed successfully! Your order ID is: ' . $order_id,
        'order_id' => $order_id
    ]);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database error: Unable to save order. Please try again.'
    ]);
}
?>