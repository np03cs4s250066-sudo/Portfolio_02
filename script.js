// ----------------------------
// MOBILE MENU TOGGLE
// ----------------------------
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});

// Close menu when clicking any link (mobile only)
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    });
});

// ----------------------------
// SMOOTH SCROLL FOR NAVIGATION
// ----------------------------
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ----------------------------
// SCROLL PROGRESS BAR
// ----------------------------
const progressBar = document.createElement("div");
progressBar.id = "scroll-progress";
progressBar.style.position = "fixed";
progressBar.style.top = "0";
progressBar.style.left = "0";
progressBar.style.height = "5px";
progressBar.style.background = "#00aaff";
progressBar.style.width = "0%";
progressBar.style.zIndex = "9999";
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + "%";
});

// ----------------------------
// CONTACT FORM VALIDATION
// ----------------------------
const form = document.getElementById("contact-form");
const responseMessage = document.getElementById("form-response");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name.length < 2) {
        responseMessage.style.color = "red";
        responseMessage.textContent = "Name must be at least 2 characters.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        responseMessage.style.color = "red";
        responseMessage.textContent = "Enter a valid email address.";
        return;
    }

    if (message.length < 10) {
        responseMessage.style.color = "red";
        responseMessage.textContent = "Message must be at least 10 characters.";
        return;
    }

    responseMessage.style.color = "green";
    responseMessage.textContent = "Thank you! Your message has been sent.";

    form.reset();
});
