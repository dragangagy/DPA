function checkLogin() {
    var credentials = [
        { username: "DRAGAN",    password: "1611982" },
        { username: "VIKTORIJA", password: "1633214" },
        { username: "SUZANA",    password: "2594037" },
        { username: "DRAGANA",   password: "0240115" },
        { username: "KATARINA",  password: "8470112" },
        { username: "DRAGANA",   password: "1030528" },
        { username: "SANDRA",    password: "1633214" },
    ];

    var usernameEl = document.getElementById("username");
    var passwordEl = document.getElementById("password");
    var errorEl = document.getElementById("loginError");

    if (!usernameEl || !passwordEl) {
        return;
    }

    var username = usernameEl.value.toUpperCase().trim();
    var password = passwordEl.value;

    var validCredentials = credentials.find(function (cred) {
        return cred.username === username && cred.password === password;
    });

    if (validCredentials) {
        if (errorEl) {
            errorEl.textContent = "";
        }
        window.location.href = "index-main.html";
        return;
    }

    var message = "Pogrešno ime ili ID. Pokušajte ponovo.";
    if (errorEl) {
        errorEl.textContent = message;
    } else {
        // Fallback only if login page has no inline error slot.
        window.alert(message);
    }
}

function bindLoginForm() {
    var form = document.getElementById("loginForm");
    if (!form) {
        return;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        checkLogin();
    });

    var button = form.querySelector('button[type="submit"], button[type="button"]');
    if (button) {
        button.addEventListener("click", function (e) {
            e.preventDefault();
            checkLogin();
        });
    }

    // Enter in either field submits (works even if button stays type=button).
    ["username", "password"].forEach(function (id) {
        var el = document.getElementById(id);
        if (!el) {
            return;
        }
        el.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                checkLogin();
            }
        });
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindLoginForm);
} else {
    bindLoginForm();
}

/* Legacy names kept so old markup never throws ReferenceError. */
function caseUnavailable(event) {
    if (event && event.preventDefault) {
        event.preventDefault();
    }
    return false;
}
function checkPassword1() { return false; }
function checkPassword11() { return false; }
function checkPassword2(e) { return caseUnavailable(e); }
function checkPassword3(e) { return caseUnavailable(e); }
function checkPassword4(e) { return caseUnavailable(e); }
function checkPassword5(e) { return caseUnavailable(e); }
function checkPassword6(e) { return caseUnavailable(e); }
function checkPassword7(e) { return caseUnavailable(e); }
function checkPassword8(e) { return caseUnavailable(e); }
function checkPassword9(e) { return caseUnavailable(e); }
function checkPassword10(e) { return caseUnavailable(e); }
function checkPassword12(e) { return caseUnavailable(e); }
