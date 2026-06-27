// ================= REGISTER =================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const role = document.getElementById("role").value;

        // Password validation
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        // Student email validation
        if (role === "student" && !email.endsWith("@iiita.ac.in")) {
            alert("Students must register using IIITA email ID");
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role
                })
            });

            const data = await res.json();

            if (data.success) {
                alert("Registration successful!");
                window.location.href = "login.html";
            } else {
                alert(data.message || "Registration failed");
            }

        } catch (error) {
            alert("Registration failed. Please try again.");
            console.error(error);
        }
    });
}


// ================= PAGE ACCESS (PROTECTION) =================
function checkAccess(expectedRole) {
    const role = localStorage.getItem("role");

    if (!role || role !== expectedRole) {
        alert("Access Denied!");
        window.location.href = "login.html";
    }
}


// ================= GET CURRENT USER =================
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("user"));
}


// ================= LOGOUT =================
function logout() {
    localStorage.clear();
    window.location.href = "login.html";
}