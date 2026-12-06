

document.addEventListener("DOMContentLoaded", function () {
    // Ensure hero background video plays automatically
    const heroVideo = document.querySelector(".hero-video");
    if (heroVideo) {
        heroVideo.muted = true;
        heroVideo.play().catch(function () {
            document.addEventListener("click", function () {
                heroVideo.play();
            }, { once: true });
        });
    }

    // Mobile menu toggle & active nav link
    const navToggle = document.getElementById("navToggle");
    const navList = document.getElementById("navList");

    if (navToggle && navList) {
        navToggle.addEventListener("click", function () {
            navList.classList.toggle("open");
        });
    }

    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-list a").forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active-link");
        }
    });






    // Inline form status message
    function showAlert(containerId, message, type) {
        const container = document.getElementById(containerId);
        if (!container) return;
        const colorClass = type === "success" ? "text-success" : "text-danger";
        container.innerHTML = '<p class="fw-semibold mb-0 ' + colorClass + '">' + message + "</p>";
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Booking form validation
    const bookingForm = document.getElementById("bookingForm");
    if (bookingForm) {
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const date = document.getElementById("date").value.trim();
            const service = document.getElementById("service").value.trim();
            const people = parseInt(document.getElementById("people").value, 10);

            if (!date) {
                showAlert("bookingAlert", "Please select a travel date.", "danger");
                return;
            }
            if (!service) {
                showAlert("bookingAlert", "Please select a tour service.", "danger");
                return;
            }
            if (isNaN(people) || people < 1) {
                showAlert("bookingAlert", "Please enter at least 1 person.", "danger");
                return;
            }

            showAlert(
                "bookingAlert",
                "Trip booked for " + people + " person(s) on " + date + " (" + service + ").",
                "success"
            );
            bookingForm.reset();
        });
    }

    // Contact form validation
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name.length < 2) {
                showAlert("contactAlert", "Please enter your name (at least 2 characters).", "danger");
                return;
            }
            if (!isValidEmail(email)) {
                showAlert("contactAlert", "Please enter a valid email address.", "danger");
                return;
            }
            if (!subject) {
                showAlert("contactAlert", "Please enter a subject.", "danger");
                return;
            }
            if (message.length < 5) {
                showAlert("contactAlert", "Please enter a message (at least 5 characters).", "danger");
                return;
            }

            showAlert("contactAlert", "Thank you, " + name + "! Your message has been sent.", "success");
            contactForm.reset();
        });
    }


 
    // Services search & category filter
    const serviceSearch = document.getElementById("serviceSearch");
    const serviceFilters = document.querySelectorAll(".service-filter");
    const serviceItems = document.querySelectorAll(".service-item");
    const noServiceMsg = document.getElementById("noServiceMsg");
    let activeServiceCategory = "all";

    function filterServices() {
        if (!serviceItems.length) return;
        const query = serviceSearch ? serviceSearch.value.trim().toLowerCase() : "";
        let visibleCount = 0;

        serviceItems.forEach(function (item) {
            const category = item.getAttribute("data-category");
            const name = (item.getAttribute("data-name") || "").toLowerCase();
            const matchesCategory = activeServiceCategory === "all" || category === activeServiceCategory;
            const matchesQuery = !query || name.includes(query) || item.textContent.toLowerCase().includes(query);

            if (matchesCategory && matchesQuery) {
                item.classList.remove("d-none");
                visibleCount++;
            } else {
                item.classList.add("d-none");
            }
        });

        if (noServiceMsg) {
            noServiceMsg.classList.toggle("d-none", visibleCount > 0);
        }
    }

    if (serviceSearch) {
        serviceSearch.addEventListener("input", filterServices);
    }




    serviceFilters.forEach(function (btn) {
        btn.addEventListener("click", function () {
            serviceFilters.forEach(function (b) { b.classList.remove("active"); });
            btn.classList.add("active");
            activeServiceCategory = btn.getAttribute("data-category");
            filterServices();
        });
    });











    // Booking cost calculator
    const calcBtn = document.getElementById("calcBtn");
    const calcService = document.getElementById("calcService");
    const calcPeople = document.getElementById("calcPeople");
    const calcDays = document.getElementById("calcDays");
    const calcResult = document.getElementById("calcResult");

    function updateCalculation() {
        if (!calcService || !calcPeople || !calcDays || !calcResult) return;
        const rate = parseFloat(calcService.value) || 0;
        const people = Math.max(1, parseInt(calcPeople.value, 10) || 1);
        const days = Math.max(1, parseInt(calcDays.value, 10) || 1);
        const total = rate * people * days;
        calcResult.textContent = "Estimated Total: M" + total.toLocaleString();
    }

    if (calcBtn) {
        calcBtn.addEventListener("click", updateCalculation);
        calcService.addEventListener("change", updateCalculation);
        calcPeople.addEventListener("input", updateCalculation);
        calcDays.addEventListener("input", updateCalculation);
    }

});
