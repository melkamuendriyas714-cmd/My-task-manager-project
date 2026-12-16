
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function(event) {

    // Prevent normal form submission
    event.preventDefault();

    // Get values from HTML inputs
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Prepare login data
    const loginData = {
        email: email,
        password: password
    };

    try {

        // Send data to PHP backend
        const response = await fetch("backend/auth/login.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "same-origin",

            body: JSON.stringify(loginData)

        });

        // Convert PHP response to JSON
        const result = await response.json();

        const message = document.getElementById("message");

        if (result.success) {

            message.innerHTML = `
                <div class="alert alert-success">
                    ${result.message}
                </div>
            `;

            // Redirect after successful login
            window.location.href = result.redirect;

        } else {

            message.innerHTML = `
                <div class="alert alert-danger">
                    ${result.message}
                </div>
            `;

        }

    } catch (error) {

        document.getElementById("message").innerHTML = `
            <div class="alert alert-danger">
                Unable to connect to the server.
            </div>
        `;

        console.error(error);

    }

});
