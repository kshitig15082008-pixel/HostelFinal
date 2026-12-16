// Checks the enquiry form on Contact.html before it is submitted
function validateForm() {
    var ok = true;

    var name = document.getElementById("fullname").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var programme = document.getElementById("programme").value;
    var message = document.getElementById("message").value;

    // Clear old messages
    document.getElementById("err-name").textContent = "";
    document.getElementById("err-email").textContent = "";
    document.getElementById("err-phone").textContent = "";
    document.getElementById("err-programme").textContent = "";
    document.getElementById("err-message").textContent = "";
    document.getElementById("successMessage").textContent = "";

    // Name
    if (name == "") {
        document.getElementById("err-name").textContent = "Please enter your full name.";
        ok = false;
    }

    // Email: must have text, one @, and a dot after the @
    var at = email.indexOf("@");
    var dot = email.lastIndexOf(".");
    if (email == "") {
        document.getElementById("err-email").textContent = "Please enter your email.";
        ok = false;
    } else if (at < 1 || dot < at + 2 || dot == email.length - 1 || email.indexOf(" ") != -1) {
        document.getElementById("err-email").textContent = "Please enter a valid email, like name@example.com.";
        ok = false;
    }

    // Phone: exactly 10 digits
    var digitsOnly = true;
    for (var i = 0; i < phone.length; i++) {
        if (phone.charAt(i) < "0" || phone.charAt(i) > "9") {
            digitsOnly = false;
        }
    }
    if (phone == "") {
        document.getElementById("err-phone").textContent = "Please enter your phone number.";
        ok = false;
    } else if (phone.length != 10 || digitsOnly == false) {
        document.getElementById("err-phone").textContent = "Phone number must be exactly 10 digits.";
        ok = false;
    }

    // Programme
    if (programme == "") {
        document.getElementById("err-programme").textContent = "Please choose a programme.";
        ok = false;
    }

    // Message
    if (message == "") {
        document.getElementById("err-message").textContent = "Please type your message.";
        ok = false;
    }

    if (ok == true) {
        document.getElementById("successMessage").textContent = "Thank you, " + name + "! Your enquiry has been received.";
        document.getElementById("enquiryForm").reset();
    }

    // There is no server yet, so never send the form away
    return false;
}
