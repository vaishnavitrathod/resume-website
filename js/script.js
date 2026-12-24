$(function () {
  $("#year").text(new Date().getFullYear());
  $(".print").on("click", function () { window.print(); });
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const message = $("#message").val().trim();
    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      $("#status").text("Please enter your name, a valid email and a message.");
      return;
    }
    $("#status").text("");
    const body = message + "\n\nFrom: " + name + " (" + email + ")";
    window.location.href = "mailto:trvaishnavi104@gmail.com?subject=Website%20message&body="
      + encodeURIComponent(body);
  });
});
