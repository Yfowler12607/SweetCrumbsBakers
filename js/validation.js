/* ==========================================
   NORTH STAR BAKERY
   Contact Form Validation
   ========================================== */

// Display a validation error
function showError(elementId, message) {

    const errorElement =
        document.getElementById(elementId);

    errorElement.textContent = message;

}

// Clear validation errors
function clearErrors() {

    const errorFields = [
        "name-error",
        "email-error",
        "details-error"
    ];

    errorFields.forEach(fieldId => {

        showError(fieldId, "");

    });

}

// Validate customer name
function validateName(name) {

    if (name.trim() === "") {
        return "Please enter your full name.";
    }

    if (name.trim().length < 2) {
        return "Your name must contain at least 2 characters.";
    }

    return "";
}

// Validate email
function validateEmail(email) {

    if (email.trim() === "") {
        return "Please enter your email address.";
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return "Please enter a valid email address.";
    }

    return "";
}

// Validate order details
function validateDetails(details) {

    if (details.trim() === "") {
        return "Please describe your order or question.";
    }

    if (details.trim().length < 10) {
        return "Please enter at least 10 characters.";
    }

    return "";
}

// Validate form
function validateForm(event) {

    event.preventDefault();

    clearErrors();

    const name =
        document.getElementById(
            "customer-name"
        ).value;

    const email =
        document.getElementById(
            "customer-email"
        ).value;

    const details =
        document.getElementById(
            "item-details"
        ).value;

    const nameError = validateName(name);
    const emailError = validateEmail(email);
    const detailsError = validateDetails(details);

    let isValid = true;

    if (nameError) {

        showError("name-error", nameError);
        isValid = false;

    }

    if (emailError) {

        showError("email-error", emailError);
        isValid = false;

    }

    if (detailsError) {

        showError("details-error", detailsError);
        isValid = false;

    }

    const formMessage =
        document.getElementById(
            "form-message"
        );

    if (!isValid) {

        formMessage.textContent =
            "Please correct the highlighted fields.";

        return;
    }

    formMessage.textContent =
        "Your form is valid. This is a demonstration form and has not been submitted to the bakery.";

}

// Initialize validation
document.addEventListener(
    "DOMContentLoaded",
    () => {

        const form =
            document.getElementById(
                "bakery-form"
            );

        if (form) {

            form.addEventListener(
                "submit",
                validateForm
            );

        }

    }
);