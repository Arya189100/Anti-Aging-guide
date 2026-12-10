// SETTINGS
// Optional: your external email tool's / webhook / Google Apps Script form-post URL
var FORM_URL = "https://script.google.com/macros/s/AKfycbz3Ot0EP9GGzQM3nK4RjxDj76NCdcVjkP80_5ShNgE7nikhvNqyqkXjXZBYY9ECTXy6eg/exec";

function setView(ty) {
    var v1 = document.getElementById("v1");
    var v2 = document.getElementById("v2");
    if (v1) v1.hidden = ty;
    if (v2) v2.hidden = !ty;
    window.scrollTo(0, 0);
}

document.addEventListener("submit", function (ev) {
    var form = ev.target;
    if (!form || form.id !== "f") return;
    ev.preventDefault();

    var err = document.getElementById("err");
    if (!form.checkValidity()) {
        err.textContent = "Please enter your first name (letters only) and a valid email, then press the button.";
        err.style.display = "block";
        return;
    }

    err.style.display = "none";
    document.getElementById("h").textContent = "Thank You, " + form.first_name.value.trim() + "!";

    var formData = new FormData(form);

    // Submit to Netlify Forms
    try {
        fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString()
        }).catch(function () { });
    } catch (e) { }

    // Optional external form endpoint
    if (FORM_URL) {
        try {
            fetch(FORM_URL, { method: "POST", mode: "no-cors", body: formData }).catch(function () { });
        } catch (e) { }
    }

    setView(true);
}, true);

document.addEventListener("click", function (ev) {
    var a = ev.target.closest && ev.target.closest("#top");
    if (a) {
        ev.preventDefault();
        window.scrollTo(0, 0);
        var firstInput = document.querySelector("#f input[name='first_name']");
        if (firstInput) firstInput.focus();
    }
}, true);

// Gracefully handle missing/broken images
document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("img").forEach(function (img) {
        img.addEventListener("error", function () {
            img.classList.add("img-fallback");
        });
    });
});
