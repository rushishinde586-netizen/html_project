
// ==============================
// BASTIAN CAFE - JAVASCRIPT
// ==============================

// 1. DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

// Apply previously saved theme
const savedTheme = localStorage.getItem("bastian-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeButton() {
    if (themeToggle) {
        themeToggle.textContent =
            document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    }
}

updateThemeButton();

if (themeToggle) {
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        const currentTheme =
            document.body.classList.contains("dark-mode") ? "dark" : "light";

        localStorage.setItem("bastian-theme", currentTheme);
        updateThemeButton();
    });
}


// 2. MOBILE HAMBURGER MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after clicking a navigation link
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// 3. IMAGE GALLERY LIGHTBOX

const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(function (image) {
    image.addEventListener("click", function () {
        if (lightbox && lightboxImage) {
            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;
            lightbox.classList.add("show");
        }
    });
});

if (closeLightbox) {
    closeLightbox.addEventListener("click", function () {
        lightbox.classList.remove("show");
    });
}

if (lightbox) {
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            lightbox.classList.remove("show");
        }
    });
}

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox) {
        lightbox.classList.remove("show");
    }
});


// 4. BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (backToTop) {
        backToTop.classList.toggle("show", window.scrollY > 300);
    }
});

if (backToTop) {
    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// 5. BOOKING FORM VALIDATION

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    const dateInput = document.getElementById("date");

    // Prevent selecting a past date
    if (dateInput) {
        const today = new Date();
        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        dateInput.min = localToday;
    }

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const guests = document.getElementById("guests");
        const date = document.getElementById("date");
        const formMessage = document.getElementById("formMessage");

        // Clear old errors
        document.querySelectorAll(".error").forEach(function (error) {
            error.textContent = "";
        });

        formMessage.textContent = "";

        let isValid = true;

        function showError(input, message) {
            const error = input.parentElement.querySelector(".error");
            if (error) {
                error.textContent = message;
            }
            isValid = false;
        }

        // Name validation
        if (name.value.trim().length < 3) {
            showError(name, "Please enter at least 3 characters.");
        }

        // Email validation
        if (!email.validity.valid) {
            showError(email, "Please enter a valid email address.");
        }

        // Phone validation
        if (!phone.validity.valid) {
            showError(phone, "Enter a valid 10-digit mobile number.");
        }

        // Guest validation
        if (guests.value < 1 || guests.value > 12) {
            showError(guests, "Choose between 1 and 12 guests.");
        }

        // Date validation
        if (!date.value || date.value < date.min) {
            showError(date, "Please select today or a future date.");
        }

        if (!bookingForm.checkValidity()) {
            isValid = false;
        }

        if (isValid) {
            formMessage.textContent =
                "Thank you! Your reservation request has been submitted successfully.";

            formMessage.style.color = "green";
            bookingForm.reset();
            dateInput.min = new Date().toISOString().split("T")[0];
        } else {
            formMessage.textContent =
                "Please correct the highlighted fields and try again.";

            formMessage.style.color = "#dc4444";
        }
    });
}
