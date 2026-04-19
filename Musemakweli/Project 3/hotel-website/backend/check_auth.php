<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

// Check if user is logged in
if (isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true) {
    echo json_encode([
        'logged_in' => true,
        'username' => $_SESSION['admin_username'],
        'login_time' => $_SESSION['login_time']
    ]);
} else {
    echo json_encode([
        'logged_in' => false,
        'message' => 'Not logged in'
    ]);
}
?>