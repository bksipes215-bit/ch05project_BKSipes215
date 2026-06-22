/*
Name: Bailey Sipes
Date: 06/22/2026
*/

/*
This function checks all required fields
and counts how many are empty.
*/
function checkMissing() {

    let requiredFields =
        document.querySelectorAll(".required");

    let missing = 0;

    requiredFields.forEach(function(field) {

        if (field.value.trim() === "") {
            missing++;
        }

    });

    document.getElementById("missing-count").textContent =
        missing;

    return missing === 0;
}

/*
This function validates the email address.
The email must be at least 8 characters long.
*/
function validateEmail() {

    let email =
        document.getElementById("email");

    if (email.value.length < 8) {

        email.classList.add("invalid-email");

        return false;
    }

    email.classList.remove("invalid-email");

    return true;
}

/*
This function runs both validation checks
before allowing the form to be submitted.
*/
function validateForm() {

    let complete =
        checkMissing();

    let emailValid =
        validateEmail();

    if (!complete || !emailValid) {

        alert(
            "Please complete all required fields and enter a valid email."
        );

        return;
    }

    alert("Form submitted successfully!");
}

document
    .getElementById("submitBtn")
    .addEventListener(
        "click",
        validateForm
    );