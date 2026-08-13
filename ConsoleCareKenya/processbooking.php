<?php

require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $full_name = $_POST["full_name"];
    $email = $_POST["email"];
    $phone = $_POST["phone"];
    $service = $_POST["service"];
    $car_model = $_POST["car_model"];
    $booking_date = $_POST["booking_date"];
    $booking_time = $_POST["booking_time"];
    $message = $_POST["message"];

    $sql = "INSERT INTO bookings 
            (full_name, email, phone, service, car_model, booking_date, booking_time, message)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);

    $stmt->bind_param(
        "ssssssss",
        $full_name,
        $email,
        $phone,
        $service,
        $car_model,
        $booking_date,
        $booking_time,
        $message
    );

    if ($stmt->execute()) {
        echo "<h1>Booking Successful!</h1>";
        echo "<p>Thank you, " . htmlspecialchars($full_name) . ".</p>";
        echo "<p>Your booking has been received successfully.</p>";
        echo '<a href="../booking.html">Make Another Booking</a>';
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
    $conn->close();

} else {
    echo "Invalid request.";
}

?>