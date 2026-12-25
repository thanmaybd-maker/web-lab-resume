$(document).ready(function() {

    // home page: greeting according to time

    var hour = new Date().getHours();
    var text;

    if (hour < 12) {
        text = "Good Morning!";
    } else if (hour < 16) {
        text = "Good Afternoon!";
    } else {
        text = "Good Evening!";
    }

    $("#greeting").text(text);


    // resume page: print button

    $("#printBtn").click(function() {
        window.print();
    });


    // projects page: show and hide details

    $(".details").hide();

    $(".showBtn").click(function() {

        $(this).next(".details").slideToggle();

        if ($(this).text() == "Show Details") {
            $(this).text("Hide Details");
        } else {
            $(this).text("Show Details");
        }
    });


    // contact page: check the form and show the details

    $("#contactForm").submit(function(event) {

        event.preventDefault();

        var name = $("#name").val().trim();
        var email = $("#email").val().trim();
        var phone = $("#phone").val().trim();
        var date = $("#date").val();
        var reason = $("input[name='reason']:checked").val();
        var message = $("#message").val().trim();
        var ok = true;

        $(".error").text("");
        $("#output").hide();

        if (name == "") {
            $("#nameError").text("Enter your name");
            ok = false;
        }

        if (!/^[^ @]+@[^ @]+\.[^ @]+$/.test(email)) {
            $("#emailError").text("Enter a correct email");
            ok = false;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {
            $("#phoneError").text("Enter a 10 digit phone number");
            ok = false;
        }

        if (date == "") {
            $("#dateError").text("Select a date");
            ok = false;
        }

        if (message == "") {
            $("#messageError").text("Enter your message");
            ok = false;
        }

        if (ok) {
            $("#output").html("<h3>Details Entered</h3>");
            $("#output").append($("<p>").text("Name: " + name));
            $("#output").append($("<p>").text("Email: " + email));
            $("#output").append($("<p>").text("Phone: " + phone));
            $("#output").append($("<p>").text("Date: " + date));
            $("#output").append($("<p>").text("Reason: " + reason));
            $("#output").append($("<p>").text("Message: " + message));
            $("#output").slideDown();
        }
    });


    // clear button

    $("#contactForm").on("reset", function() {
        $(".error").text("");
        $("#output").hide();
    });

});
