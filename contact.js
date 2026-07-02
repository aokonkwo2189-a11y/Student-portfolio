function validateForm() {
    let name = document.getElementById("Name").value;
    let email = document.getElementById("Email").value;
    let phone = document.getElementById("Phone").value;
    let message = document.getElementById("Message").value;

    if (name === "" || email === "" || phone === "" || message === "") {

        alert("Please fill in all fields.");
        return false;

    }

    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return false;
    }
    if (isNaN(phone)) {
        alert("Phone number must contain only digits.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;

}