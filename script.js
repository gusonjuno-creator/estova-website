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
// ESTOVA Contact Form -> Supabase

(function () {
  var ENDPOINT = "https://mwlsycfisqeelncifmmi.supabase.co/rest/v1/enquiries";
  var KEY = "sb_publishable_xuc-aMiqCfz4yabdJH8iyQ_5HpEsTeB";

  var form = document.getElementById("contactForm");
  if (!form) return;

  var status = document.getElementById("formStatus");
  var button = form.querySelector("button[type='submit']");
  var buttonHTML = button ? button.innerHTML : "";

  function setStatus(message) {
    if (status) status.textContent = message;
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    var trap = form.elements["website"];
    if (trap && trap.value) {
      form.reset();
      setStatus("Thank you! We'll be in touch soon.");
      return;
    }

    var payload = {
      full_name: form.elements["fullName"].value.trim(),
      email: form.elements["email"].value.trim(),
      business_name: form.elements["businessName"].value.trim() || null,
      service: form.elements["service"].value,
      estimated_budget: form.elements["budget"].value || null,
      project_message: form.elements["message"].value.trim()
    };

    if (button) {
      button.disabled = true;
      button.textContent = "Sending...";
    }
    setStatus("");

    try {
      var res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "apikey": KEY,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        form.reset();
        setStatus("Thank you! Your enquiry has been sent. We'll be in touch soon.");
      } else {
        setStatus("Please check your details and try again, or email estova148@gmail.com.");
      }
    } catch (err) {
      setStatus("Network problem. Please try again, or email estova148@gmail.com.");
    }

    if (button) {
      button.disabled = false;
      button.innerHTML = buttonHTML;
    }
  });
})();