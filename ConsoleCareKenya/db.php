<?php

$servername = "localhost";
$username = "root";
$password = "root";
$database = "consolecare_db";
$port = 8889;

$conn = new mysqli(
    $servername,
    $username,
    $password,
    $database,
    $port
);

if ($conn->connect_error) {
    die("Database connection failed: " . $conn->connect_error);
}

echo "Database connected successfully!";

?>