
// =========================================================
// CONTACT FORM
// =========================================================

const form = document.getElementById("contact-form");

const statusMessage =
    document.getElementById("form-status");

const submitButton =
    document.getElementById("submit-button");


// =========================================================
// FORM SUBMISSION
// =========================================================

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    statusMessage.textContent = "";
    statusMessage.className = "form-status";

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {

        const formData = new FormData(form);

        const response = await fetch(form.action, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        if (response.ok) {

            // Successful submission

            statusMessage.textContent =
                "Thank you! Your message has been sent successfully.";

            statusMessage.classList.add("success");

            form.reset();

        } else {

            // Submission failed

            statusMessage.textContent =
                "Your message could not be sent. Please try again or contact me directly by email.";

            statusMessage.classList.add("error");

        }

    } catch (error) {

        // Network or connection error

        statusMessage.textContent =
            "A connection error occurred. Please try again or contact me directly by email.";

        statusMessage.classList.add("error");

        console.error("Contact form error:", error);

    } finally {

        // Restore the submit button

        submitButton.disabled = false;

        submitButton.textContent = "Send Message";

    }

});
