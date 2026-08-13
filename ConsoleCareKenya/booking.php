<?php

require_once "db.php";

$sql = "SELECT * FROM bookings ORDER BY created_at DESC";

$result = $conn->query($sql);

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>ConsoleCare Bookings</title>

    <link rel="stylesheet" href="../css/style.css">
</head>

<body>

<header>
    <h1>ConsoleCare Kenya</h1>
</header>

<main>

    <h2>Customer Bookings</h2>

    <?php if ($result && $result->num_rows > 0): ?>

        <table border="1" cellpadding="10">

            <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Console Model</th>
                <th>Date</th>
                <th>Time</th>
                <th>Message</th>
            </tr>

            <?php while ($row = $result->fetch_assoc()): ?>

                <tr>
                    <td><?php echo $row["id"]; ?></td>

                    <td>
                        <?php echo htmlspecialchars($row["full_name"]); ?>
                    </td>

                    <td>
                        <?php echo htmlspecialchars($row["email"]); ?>
                    </td>

                    <td>
                        <?php echo htmlspecialchars($row["phone"]); ?>
                    </td>

                    <td>
                        <?php echo htmlspecialchars($row["service"]); ?>
                    </td>

                    <td>
                        <?php echo htmlspecialchars($row["car_model"]); ?>
                    </td>

                    <td>
                        <?php echo $row["booking_date"]; ?>
                    </td>

                    <td>
                        <?php echo $row["booking_time"]; ?>
                    </td>

                    <td>
                        <?php echo htmlspecialchars($row["message"]); ?>
                    </td>
                </tr>

            <?php endwhile; ?>

        </table>

    <?php else: ?>

        <p>No bookings found.</p>

    <?php endif; ?>

</main>

</body>
</html>

<?php
$conn->close();
?>