
// =====================================
// NEONVERSE - MAIN JAVASCRIPT
// =====================================


// 1. MOBILE SIDEBAR

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");

        menuToggle.textContent =
            sidebar.classList.contains("open") ? "✕" : "☰";
    });
}


// 2. CLOSE SIDEBAR WHEN LINK IS CLICKED

document.querySelectorAll(".sidebar nav a").forEach(link => {

    link.addEventListener("click", () => {

        if (sidebar) {
            sidebar.classList.remove("open");
        }

        if (menuToggle) {
            menuToggle.textContent = "☰";
        }

    });

});


// 3. ACTIVE SIDEBAR LINK

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".sidebar nav a").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }

});


// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// 5. FAQ ACCORDION

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    if (question) {

        question.addEventListener("click", () => {

            faqItems.forEach(otherItem => {

                if (otherItem !== item) {
                    otherItem.classList.remove("open");
                }

            });

            item.classList.toggle("open");

        });

    }

});


// 6. MOUSE GLOW EFFECT

const cursorGlow = document.createElement("div");

cursorGlow.className = "cursor-glow";

document.body.appendChild(cursorGlow);

document.addEventListener("mousemove", (event) => {

    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";

});


// 7. BUTTON HOVER EFFECT

document.querySelectorAll(".primary-btn").forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.filter = "brightness(1.3)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.filter = "brightness(1)";
    });

});


// 8. DEMO FORM HANDLING

document.querySelectorAll("[data-demo-form]").forEach(form => {

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        alert("Thank you! Your information has been received in this demo.");

        form.reset();

    });

});


// 9. PAGE LOADING ANIMATION

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if (loader) {

        setTimeout(() => {

            loader.classList.add("loader-hidden");

        }, 700);

    }

});


// 10. CURRENT YEAR

document.querySelectorAll(".current-year").forEach(element => {

    element.textContent = new Date().getFullYear();

});


// =====================================
// NEONVERSE INITIALIZED
// =====================================

console.log("NEONVERSE website initialized successfully!");
