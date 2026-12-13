const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    function closeMenu() {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.innerHTML = "☰";
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.innerHTML = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside

    document.addEventListener("click", (event) => {

        if (
            navLinks.classList.contains("active") &&
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // Close menu with Escape key

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    // Close mobile menu when returning to desktop layout

    window.addEventListener("resize", () => {

        if (window.innerWidth > 600) {
            closeMenu();
        }

    });

}
/* SCROLL REVEAL ANIMATIONS */

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

document.querySelectorAll(
    ".reveal, .service-card"
).forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});
// ESTOVA Contact Form Response

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const formStatus = document.getElementById("formStatus");

        formStatus.textContent =
            "Your enquiry hasn't been sent yet. Our submission system is being set up. Please contact us directly at estova148@gmail.com.";

        formStatus.className = "form-status error";
    });
}