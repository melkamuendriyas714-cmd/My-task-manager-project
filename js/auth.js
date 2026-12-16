
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function(event) {

    // Prevent normal form submission
    event.preventDefault();

    // Get values from HTML inputs
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Prepare data
    const userData = {
        username: username,
        email: email,
        password: password
    };

    try {

        // Send data to PHP backend
        const response = await fetch("backend/auth/register.php", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)

        });

        const result = await response.json();

        const message = document.getElementById("message");

        if (result.success) {

            message.innerHTML = `
                <div class="alert alert-success">
                    ${result.message}
                </div>
            `;

            registerForm.reset();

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
