// =====================================
// MOBILE MENU
// =====================================

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");

    if (mobileMenu.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});


// Tutup menu setelah memilih navigasi

const mobileLinks = document.querySelectorAll(".mobile-menu a");

mobileLinks.forEach(link => {
    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        menuBtn.textContent = "☰";

    });
});


// =====================================
// BUTTON EXPLORE
// =====================================

const ideaBtn = document.getElementById("ideaBtn");

ideaBtn.addEventListener("click", () => {

    const ideaSection = document.getElementById("ide");

    ideaSection.scrollIntoView({
        behavior: "smooth"
    });

});


// =====================================
// SCROLL REVEAL
// =====================================

const revealElements = document.querySelectorAll(
    ".member-card, .timeline-item, .idea-card"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {

            link.classList.add("active");

        }

    });

});