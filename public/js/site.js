let loggedIn = false;

document.addEventListener("DOMContentLoaded", () => {
    loggedIn = false;
    loadCurrentUser();
});

export async function loadCurrentUser() {

    const welcomeMessage = document.getElementById("welcomeMessage");

    // If this page doesn't have the element, do nothing.
    if (!welcomeMessage) {
        return;
    }

    try {

        const response = await fetch("/api/current-user");

        if (!response.ok) {
            welcomeMessage.textContent = "";
            return;
        }

        const user = await response.json();

        if (user && user.username && user.username.trim() !== "") {
            loggedIn = true;            welcomeMessage.textContent = `Welcome ${user.username}`;
            document.getElementById("lnkLogin").textContent = "Log Out";
            document.getElementById("lnkProfile").hidden = false;
        }
        else {
            welcomeMessage.textContent = "";
        }

    }
    catch (err) {

        console.error("Unable to retrieve current user.", err);
        welcomeMessage.textContent = "";
    }
}

document.getElementById("lnkLogin").addEventListener("click", async (e) => {
    e.preventDefault();

    if (loggedIn) {
        alert("logged in");
        
        const response = await fetch("/logout", {
            method: "POST"
        });

        loggedIn = false;

        if (response.ok) {
            //lnkProfile

            document.getElementById("lnkProfile").hidden = true;

            document.getElementById("lnkLogin").textContent =
                loggedIn ? "Logout" : "Login";
            window.location = "/login.html";

        }
    } else {

        window.location = "/login.html";

    }

});

async function loginUser()
{
    fetch("/api/auth/status")
        .then(r => r.json())
        .then(data => {

            loggedIn = data.loggedIn;

            document.getElementById("lnkLogin").textContent =
                loggedIn ? "Logout" : "Login";
        });
}

// module.exports = loadCurrentUser();