<<<<<<< HEAD

const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const origin = document.getElementById("origin").value;
    const destination = document.getElementById("destination").value;
    const freight = document.getElementById("freight").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("New Freight Quote Request");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nOrigin: " + origin +
        "\nDestination: " + destination +
        "\nFreight Type: " + freight +
        "\nDetails: " + message
    );

    window.location.href =
        "mailto:info@yourdomain.com?subject=" +
        subject + "&body=" + body;
});
=======

const quoteForm = document.getElementById("quoteForm");

quoteForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const origin = document.getElementById("origin").value;
    const destination = document.getElementById("destination").value;
    const freight = document.getElementById("freight").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("New Freight Quote Request");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nOrigin: " + origin +
        "\nDestination: " + destination +
        "\nFreight Type: " + freight +
        "\nDetails: " + message
    );

    window.location.href =
        "mailto:info@yourdomain.com?subject=" +
        subject + "&body=" + body;
});
>>>>>>> 47b47e4e9018b5ba61f659375de3a8ef75da96e4
