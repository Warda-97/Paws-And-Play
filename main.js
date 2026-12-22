// =======================================
// PAWS AND PLAY - COMPLETE JAVASCRIPT
// HOME + TEAM + CONTACT
// =======================================

document.addEventListener("DOMContentLoaded", function () {

    // =======================================
    // 1. SHARED DARK / LIGHT MODE
    // =======================================

    const THEME_KEY = "pawsAndPlayTheme";

    const themeButtons = document.querySelectorAll(
        "#themeBtn, #themeToggle"
    );

    function applyTheme(theme) {

        const isDark = theme === "dark";

        document.body.classList.toggle("dark-mode", isDark);

        themeButtons.forEach(button => {

            const icon = button.querySelector("i");

            if (icon) {
                icon.className = isDark
                    ? "fa-solid fa-sun"
                    : "fa-regular fa-moon";
            } else {
                button.textContent = isDark ? "☀️" : "🌙";
            }

            button.title = isDark
                ? "Switch to Light Mode"
                : "Switch to Dark Mode";
        });
    }

    // Load saved theme
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem(THEME_KEY) || "light";
    } catch (error) {
        console.warn("Theme storage unavailable:", error);
    }

    applyTheme(savedTheme);

    // Theme button click
    themeButtons.forEach(button => {

        button.addEventListener("click", function () {

            const isDark =
                document.body.classList.contains("dark-mode");

            const newTheme = isDark ? "light" : "dark";

            try {
                localStorage.setItem(THEME_KEY, newTheme);
            } catch (error) {
                console.warn("Theme could not be saved:", error);
            }

            applyTheme(newTheme);
        });
    });

    // Sync theme across browser tabs
    window.addEventListener("storage", function (event) {

        if (event.key === THEME_KEY) {
            applyTheme(event.newValue || "light");
        }
    });


    // =======================================
    // 2. HOME PAGE - BOOKING MODAL
    // =======================================

    const bookingModal = document.getElementById("bookingModal");
    const closeBookingModal = document.getElementById("closeModal");
    const bookingForm = document.getElementById("bookingForm");
    const serviceSelect = document.getElementById("serviceSelect");
    const bookingMessage = document.getElementById("bookingMessage");

    // Open booking modal
    document.querySelectorAll(".bookBtn").forEach(button => {

        button.addEventListener("click", function () {

            if (bookingModal) {
                bookingModal.classList.add("show");
            }
        });
    });

    // Close modal
    if (closeBookingModal && bookingModal) {

        closeBookingModal.addEventListener("click", function () {
            bookingModal.classList.remove("show");
        });
    }

    // Close when clicking outside
    if (bookingModal) {

        bookingModal.addEventListener("click", function (event) {

            if (event.target === bookingModal) {
                bookingModal.classList.remove("show");
            }
        });
    }

    // Select service Web
    document.querySelectorAll(".serviceBtn").forEach(button => {

        button.addEventListener("click", function () {

            const service = button.dataset.service;

            if (serviceSelect) {
                serviceSelect.value = service;
            }

            if (bookingModal) {
                bookingModal.classList.add("show");
            }
        });
    });

    // Booking form submission
    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("customerName")?.value.trim();
            const pet = document.getElementById("petName")?.value.trim();
            const service = serviceSelect?.value;
            const date = document.getElementById("bookingDate")?.value;

            if (!name || !pet || !service || !date) {
                alert("Please fill in all required fields!");
                return;
            }

            if (bookingMessage) {

                bookingMessage.textContent =
                    `Thank you ${name}! Your ${service} booking for ${pet} on ${date} has been received.`;
            }

            bookingForm.reset();
        });
    }


    // =======================================
    // 3. TEAM PAGE - PROFILE MODAL
    // =======================================

    const profileModal = document.getElementById("profileModal");
    const closeProfile = document.getElementById("closeProfile");
    const modalDone = document.getElementById("modalDone");

    const profileName = document.getElementById("profileName");
    const profileRole = document.getElementById("profileRole");
    const profileInfo = document.getElementById("profileInfo");

    // Open team member profile
    document.querySelectorAll(".profileBtn").forEach(button => {

        button.addEventListener("click", function () {

            if (
                profileModal &&
                profileName &&
                profileRole &&
                profileInfo
            ) {

                profileName.textContent = button.dataset.name || "";
                profileRole.textContent = button.dataset.role || "";
                profileInfo.textContent = button.dataset.info || "";

                profileModal.classList.add("show");
            }
        });
    });

    // Close profile
    function closeProfileModal() {

        if (profileModal) {
            profileModal.classList.remove("show");
        }
    }

    if (closeProfile) {
        closeProfile.addEventListener("click", closeProfileModal);
    }

    if (modalDone) {
        modalDone.addEventListener("click", closeProfileModal);
    }

    if (profileModal) {

        profileModal.addEventListener("click", function (event) {

            if (event.target === profileModal) {
                closeProfileModal();
            }
        });
    }

    // Escape key closes open modals
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeProfileModal();

            if (bookingModal) {
                bookingModal.classList.remove("show");
            }
        }
    });

    // Team Book Now button
    const teamBookBtn = document.getElementById("teamBookBtn");

    if (teamBookBtn) {

        teamBookBtn.addEventListener("click", function () {

            window.location.href = "index.html#services";
        });
    }


    // =======================================
    // 4. CONTACT PAGE - MOBILE MENU
    // =======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {

                icon.className = navLinks.classList.contains("active")
                    ? "fa-solid fa-xmark"
                    : "fa-solid fa-bars";
            }
        });

        // Close menu when link clicked Web
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.className = "fa-solid fa-bars";
                }
            });
        });
    }


    // =======================================
    // 5. PREVENT PAST DATES
    // =======================================

    const bookingDate = document.getElementById("bookingDate");
    const appointmentDate = document.getElementById("date");

    function getTodayDate() {

        const today = new Date();

        const year = today.getFullYear();

        const month = String(
            today.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            today.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    const todayDate = getTodayDate();

    if (bookingDate) {
        bookingDate.min = todayDate;
    }

    if (appointmentDate) {
        appointmentDate.min = todayDate;
    }


    // =======================================
    // 6. CONTACT PAGE - APPOINTMENT FORM
    // =======================================

    const appointmentForm = document.getElementById("appointmentForm");

    const successMessage = document.getElementById("successMessage");

    const closeMessage = document.getElementById("closeMessage");

    if (appointmentForm) {

        appointmentForm.addEventListener("submit", function (event) {

            event.preventDefault();

            // Get form values
            const name = document.getElementById("name")?.value.trim();
            const phone = document.getElementById("phone")?.value.trim();
            const email = document.getElementById("email")?.value.trim();

            const petname = document.getElementById("petname")?.value.trim();
            const pettype = document.getElementById("pettype")?.value;
            const service = document.getElementById("service")?.value;

            const date = document.getElementById("date")?.value;
            const time = document.getElementById("time")?.value;

            const additionalinfo =
                document.getElementById("additionalinfo")?.value.trim() || "";

            // Validate fields
            if (
                !name ||
                !phone ||
                !email ||
                !petname ||
                !pettype ||
                !service ||
                !date ||
                !time
            ) {

                alert("Please fill in all required fields!");
                return;
            }

            // Validate date
            if (date < getTodayDate()) {

                alert("Please select a valid future date!");
                return;
            }

            // Create appointment
            const appointment = {

                id: Date.now(),

                customerName: name,
                phoneNumber: phone,
                emailAddress: email,

                petName: petname,
                petType: pettype,

                selectedService: service,

                appointmentDate: date,
                appointmentTime: time,

                additionalInformation: additionalinfo,

                status: "Pending"
            };

            // Save appointment
            try {

                let appointments = JSON.parse(
                    localStorage.getItem("appointments") || "[]"
                );

                if (!Array.isArray(appointments)) {
                    appointments = [];
                }

                appointments.push(appointment);

                localStorage.setItem(
                    "appointments",
                    JSON.stringify(appointments)
                );

                // Show success
                if (successMessage) {

                    successMessage.classList.add("show");

                    successMessage.scrollIntoView({
                        behavior: "smooth",
                        block: "center"
                    });
                }

                // Reset form
                appointmentForm.reset();

                if (appointmentDate) {
                    appointmentDate.min = getTodayDate();
                }

            } catch (error) {

                alert("Unable to save your appointment. Please try again.");

                console.error("Storage error:", error);
            }
        });
    }


    // =======================================
    // 7. CLOSE SUCCESS MESSAGE
    // =======================================

    if (closeMessage && successMessage) {

        closeMessage.addEventListener("click", function () {

            successMessage.classList.remove("show");
        });
    }


    // =======================================
    // 8. BACK TO TOP BUTTON
    // =======================================

    const backToTop = document.getElementById("backToTop");

    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({

                top: 0,
                behavior: "smooth"

            });
        });
    }

});


// =======================================
// 9. SCROLL TO CONTACT FORM
// =======================================

function scrollToForm() {

    const form = document.getElementById("appointmentForm");

    if (form) {

        form.scrollIntoView({

            behavior: "smooth",
            block: "center"

        });
    }
}


// =================================
// HOME PAGE ACTIVE NAVBAR SCROLL SPY
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll(
        "#home, #services, #about"
    );

    const navLinks = document.querySelectorAll(
        ".nav-links a[href^='#']"
    );

    // Run only on Home page window.location.href = "Web.html#services";
    if (!document.getElementById("home") || !navLinks.length) {
        return;
    }

    function updateActiveLink() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop =
                section.getBoundingClientRect().top;

            if (sectionTop <= 130) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");
            link.removeAttribute("aria-current");

            if (
                link.getAttribute("href") ===
                "#" + currentSection
            ) {

                link.classList.add("active");
                link.setAttribute("aria-current", "location");

            }

        });

    }

    // Change active link while scrolling
    window.addEventListener("scroll", updateActiveLink);

    // Check active section on page load
    updateActiveLink();

});
