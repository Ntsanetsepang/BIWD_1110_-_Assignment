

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

    // 1 Interactive navigation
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






    // 2. Dark Mode
    const darkModeToggle = document.getElementById("darkModeToggle");

    function applyTheme(isDark) {
        document.body.classList.toggle("dark-mode", isDark);
        if (darkModeToggle) {
            darkModeToggle.innerHTML = isDark
                ? '<i class="fas fa-sun"></i> Light Mode'
                : '<i class="fas fa-moon"></i> Dark Mode';
        }
    }



    applyTheme(false);

    if (darkModeToggle) {
        darkModeToggle.addEventListener("click", function () {
            const isDark = !document.body.classList.contains("dark-mode");
            applyTheme(isDark);
        });
    }




    //3  ALERT FUNCTION
    function showAlert(containerId, message, type) {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML =
            '<div class="alert alert-' + type + ' alert-dismissible fade show" role="alert">' +
            message +
            '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' +
            "</div>";
    }







    // 4 Book form validation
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

            localStorage.setItem("lastBooking", JSON.stringify({ date: date, service: service, people: people }));
            showAlert(
                "bookingAlert",
                "Trip booked for " + people + " person(s) on " + date + " (" + service + ").",
                "success"
            );
            bookingForm.reset();
        });
    }

    // 4. Contact Form Validation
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


 
    //  5 Services Search & Category Filter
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











    // 6. Booking Cost Calculator (services.html)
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
