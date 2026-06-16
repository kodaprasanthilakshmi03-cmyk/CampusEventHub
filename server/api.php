<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Content-Type: application/json");

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
    http_response_code(200);
    exit();
}

$conn = new mysqli(
    "localhost",
    "root",
    " ",
    "ticketshow"
);

if ($conn->connect_error) {

    die(json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]));
}

$data = json_decode(
    file_get_contents("php://input"),
    true
);

$action = $_GET['action'] ?? '';

/* ==========================
   REGISTER
========================== */

if ($action === 'register') {

    $email =
    $data['email'] ?? '';

    $password =
    password_hash(
        $data['password'],
        PASSWORD_DEFAULT
    );

    $role =
    strtolower(
        $data['role'] ?? 'user'
    );

    $college =
    $data['college'] ?? '';

    $stmt = $conn->prepare(
        "SELECT id
         FROM users
         WHERE email = ?"
    );

    $stmt->bind_param(
        "s",
        $email
    );

    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows > 0) {

        echo json_encode([
            "success" => false,
            "message" => "Email already exists"
        ]);

    } else {

        $stmt = $conn->prepare(
            "
            INSERT INTO users
            (
                email,
                password,
                role,
                college
            )
            VALUES
            (
                ?,?,?,?
            )
            "
        );

        $stmt->bind_param(
            "ssss",
            $email,
            $password,
            $role,
            $college
        );

        if ($stmt->execute()) {

            echo json_encode([
                "success" => true,
                "message" => "User registered successfully"
            ]);

        } else {

            echo json_encode([
                "success" => false,
                "message" => $stmt->error
            ]);

        }
    }
}

/* ==========================
   LOGIN
========================== */

elseif ($action === 'login') {

    $email =
    $data['email'] ?? '';

    $password =
    $data['password'] ?? '';

    $role =
    strtolower(
        $data['role'] ?? 'user'
    );

    $stmt = $conn->prepare(
        "
        SELECT
            id,
            email,
            role,
            college,
            password
        FROM users
        WHERE email = ?
        AND role = ?
        "
    );

    $stmt->bind_param(
        "ss",
        $email,
        $role
    );

    $stmt->execute();

    $result =
    $stmt->get_result();

    if ($row = $result->fetch_assoc()) {

        if (
            password_verify(
                $password,
                $row['password']
            )
        ) {

            echo json_encode([

                "success" => true,

                "user" => [

                    "id" =>
                    $row['id'],

                    "email" =>
                    $row['email'],

                    "role" =>
                    $row['role'],

                    "college" =>
                    $row['college']

                ]

            ]);

        } else {

            echo json_encode([
                "success" => false,
                "message" => "Invalid credentials"
            ]);

        }

    } else {

        echo json_encode([
            "success" => false,
            "message" => "Invalid credentials"
        ]);

    }
}

/* ==========================
   ADMIN STATS
========================== */

elseif ($action === 'getStats') {

    $events = $conn->query(
        "SELECT COUNT(*) AS total
         FROM events"
    )->fetch_assoc()['total'];

    $users = $conn->query(
        "SELECT COUNT(*) AS total
         FROM users"
    )->fetch_assoc()['total'];

    $bookings = $conn->query(
        "SELECT COUNT(*) AS total
         FROM bookings"
    )->fetch_assoc()['total'];

    $seats = 0;

    $seatCheck =
    $conn->query(
        "SHOW TABLES LIKE 'booked_seats'"
    );

    if($seatCheck->num_rows > 0){

        $seats =
        $conn->query(
            "
            SELECT COUNT(*) AS total
            FROM booked_seats
            "
        )->fetch_assoc()['total'];
    }

    echo json_encode([
        "events" => $events,
        "users" => $users,
        "bookings" => $bookings,
        "seats" => $seats
    ]);
}

/* ==========================
   INVALID ACTION
========================== */

else {

    echo json_encode([
        "success" => false,
        "message" => "Invalid action"
    ]);
}

$conn->close();

?>