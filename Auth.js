-document.addEventListener("DOMContentLoaded", function () {

    // ==============================
    // GET ELEMENTS
    // ==============================

    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const formTitle = document.getElementById("formTitle");
    const formDescription = document.getElementById("formDescription");

    const authMessage = document.getElementById("authMessage");

    const accountPanel = document.getElementById("accountPanel");
    const welcomeUser = document.getElementById("welcomeUser");
    const logoutBtn = document.getElementById("logoutBtn");

    // Demo account only lives in memory.
    // Nothing is saved to localStorage.
    let demoAccount = null;


    // ==============================
    // SHOW MESSAGE
    // ==============================

    function showMessage(message, type) {

        authMessage.textContent = message;

        authMessage.className =
            "auth-message " + type;
    }


    // ==============================
    // SWITCH FORMS
    // ==============================

    function showLogin() {

        loginForm.hidden = false;
        signupForm.hidden = true;

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

        formTitle.textContent = "Welcome Back!";

        formDescription.textContent =
            "Login to continue your pet care journey.";

        showMessage("", "");
    }


    function showSignup() {

        signupForm.hidden = false;
        loginForm.hidden = true;

        signupTab.classList.add("active");
        loginTab.classList.remove("active");

        formTitle.textContent = "Join Paws & Play!";

        formDescription.textContent =
            "Create your account and join our pet-loving community.";

        showMessage("", "");
    }


    loginTab.addEventListener("click", showLogin);

    signupTab.addEventListener("click", showSignup);

    document.getElementById("goSignup")
        .addEventListener("click", showSignup);

    document.getElementById("goLogin")
        .addEventListener("click", showLogin);


    // ==============================
    // SHOW / HIDE PASSWORD
    // ==============================

    document.querySelectorAll(".toggle-password")
        .forEach(button => {

            button.addEventListener("click", function () {

                const input = document.getElementById(
                    button.dataset.target
                );

                const isPassword =
                    input.type === "password";

                input.type = isPassword
                    ? "text"
                    : "password";

                button.querySelector("i").className =
                    isPassword
                        ? "fa-regular fa-eye-slash"
                        : "fa-regular fa-eye";

                button.setAttribute(
                    "aria-label",
                    isPassword ? "Hide password" : "Show password"
                );

            });

        });


    // ==============================
    // SIGNUP
    // ==============================

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document
            .getElementById("signupName")
            .value.trim();

        const email = document
            .getElementById("signupEmail")
            .value.trim()
            .toLowerCase();

        const password = document
            .getElementById("signupPassword")
            .value;

        const confirmPassword = document
            .getElementById("confirmPassword")
            .value;


        // Validate name
        if (name.length < 2) {

            showMessage(
                "Please enter a valid full name.",
                "error"
            );

            return;
        }


        // Validate password
        if (password.length < 8) {

            showMessage(
                "Password must contain at least 8 characters.",
                "error"
            );

            return;
        }


        // Compare passwords
        if (password !== confirmPassword) {

            showMessage(
                "Passwords do not match!",
                "error"
            );

            return;
        }


        // Frontend demonstration only
        demoAccount = {
            name: name,
            email: email,
            password: password
        };


        signupForm.reset();

        showLogin();

        document.getElementById("loginEmail").value = email;

        showMessage(
            "Demo account created successfully! Please login.",
            "success"
        );

    });


    // ==============================
    // LOGIN
    // ==============================

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document
            .getElementById("loginEmail")
            .value.trim()
            .toLowerCase();

        const password = document
            .getElementById("loginPassword")
            .value;


        if (!demoAccount) {

            showMessage(
                "Please create a demo account first.",
                "error"
            );

            return;
        }


        if (
            email === demoAccount.email &&
            password === demoAccount.password
        ) {

            loginForm.hidden = true;

            document.querySelector(".form-tabs").hidden = true;

            accountPanel.hidden = false;

            welcomeUser.textContent =
                "Welcome, " + demoAccount.name + "!";

            formTitle.textContent = "Login Successful!";

            formDescription.textContent =
                "You are viewing the frontend authentication demo.";

            showMessage(
                "You have successfully signed in to the demo.",
                "success"
            );

            loginForm.reset();

        } else {

            showMessage(
                "Invalid email or password!",
                "error"
            );

        }

    });


    // ==============================
    // LOGOUT
    // ==============================

    logoutBtn.addEventListener("click", function () {

        accountPanel.hidden = true;

        document.querySelector(".form-tabs").hidden = false;

        showLogin();

        showMessage(
            "You have logged out successfully.",
            "success"
        );

    });


    // ==============================
    // SHARED DARK / LIGHT MODE
    // ==============================

    const themeBtn = document.getElementById("themeBtn");

    const THEME_KEY = "pawsAndPlayTheme";


    function applyTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle(
            "dark-mode",
            isDark
        );

        themeBtn.querySelector("i").className =
            isDark
                ? "fa-solid fa-sun"
                : "fa-regular fa-moon";

        themeBtn.title = isDark
            ? "Switch to Light Mode"
            : "Switch to Dark Mode";
    }


    // Load saved theme
    let savedTheme = "light";

    try {
        savedTheme =
            localStorage.getItem(THEME_KEY) || "light";
    } catch (error) {
        console.warn("Theme storage unavailable.");
    }

    applyTheme(savedTheme);


    // Toggle theme
    themeBtn.addEventListener("click", function () {

        const isDark =
            document.body.classList.contains("dark-mode");

        const newTheme =
            isDark ? "light" : "dark";

        try {
            localStorage.setItem(
                THEME_KEY,
                newTheme
            );
        } catch (error) {
            console.warn("Theme could not be saved.");
        }

        applyTheme(newTheme);

    });


    // Sync theme across tabs
    window.addEventListener("storage", function (event) {

        if (event.key === THEME_KEY) {
            applyTheme(event.newValue || "light");
        }

    });

});