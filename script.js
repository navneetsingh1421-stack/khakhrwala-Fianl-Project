
// SELECT THE ENQUIRY FORM
const enquiryForm = document.getElementById("enquiryForm");

// ADD FORM SUBMISSION EVENT
enquiryForm.addEventListener("submit", function(event) {

    // PREVENT DEFAULT FORM SUBMISSION
    event.preventDefault();

    // GET USER INPUT VALUES
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // CREATE EMAIL SUBJECT
    const subject = encodeURIComponent("Customer Enquiry");

    // CREATE EMAIL BODY
    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    // OPEN EMAIL APPLICATION
    window.location.href =
        "mailto:contact@sonalbenkhakhrawala.com" +
        "?subject=" + subject +
        "&body=" + body;

});
