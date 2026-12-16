
<?php

session_start();

// Check whether the user is logged in
if (!isset($_SESSION["user_id"])) {

    // Redirect to login page
    header("Location: ../login.html");
    exit;
}

?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>My Dashboard</title>

    <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
        rel="stylesheet">
</head>

<body class="bg-light">

    <nav class="navbar navbar-dark bg-primary">
        <div class="container">

            <a class="navbar-brand" href="#">
                Personal Daily Planner
            </a>

        </div>
    </nav>

    <div class="container mt-5">

        <div class="card shadow">

            <div class="card-body p-4">

                <h2>
                    Welcome, <?php echo htmlspecialchars($_SESSION["username"]); ?>!
                </h2>

                <p>You have successfully logged in.</p>

            </div>

        </div>

    </div>

</body>
</html>
 