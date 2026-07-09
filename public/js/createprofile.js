const password = document.getElementById("profPassword");
const confirmPassword = document.getElementById("profCfrmPassword");
const message = document.getElementById("message");

password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validatePassword);

document
.getElementById("createProfileForm")
.addEventListener("submit", async function(e){

    e.preventDefault();

    const profile = {

        firstName: document.getElementById("firstName").value,

        lastName: document.getElementById("lastName").value,

        phoneNumber: document.getElementById("phoneNumber").value,

        useremail:  document.getElementById("profEmail").value,

        password:  document.getElementById("profPassword").value
    };

    // if(profile.cnfrmPswrd != null && profile.password != null)
    // {
    //     comparePasswword(profile.password,profile.cnfrmPswrd);
    // }

    try{
        const response = await fetch("/createProfile",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(profile)

        });

        const result = await response.json();

        if(response.ok){

            document.getElementById("message").style.color="green";

            document.getElementById("message").innerHTML =
                "Profile created successfully!";

            document.getElementById("loginSection").style.display="block";

            document.getElementById("createProfileForm").reset();

            document.getElementById("loginSection").hidden = false;
            document.getElementById("loginSection").removeAttribute("hidden");
            
        }
        else{

            document.getElementById("message").style.color="red";

            document.getElementById("message").innerHTML =
                result.message || "Unable to create profile.";

        }

    }
    catch(error){

        console.error(error);

        document.getElementById("message").style.color="red";

        document.getElementById("message").innerHTML =
            "Server error.";

    }

});

function validatePassword() {
  if (password.value !== confirmPassword.value) {
    confirmPassword.setCustomValidity("Passwords do not match.");
    message.textContent = "Passwords do not match.";
    message.style.color = "red";
  } else {
    confirmPassword.setCustomValidity("");
    message.textContent = "Passwords match.";
    message.style.color = "green";
  }
}
