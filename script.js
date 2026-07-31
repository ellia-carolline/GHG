/* ===========================================
   LOADER
=========================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});

/* ===========================================
   STICKY HEADER
=========================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.padding = "0";

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";

        header.style.background = "#ffffff";

    } else {

        header.style.boxShadow = "0 3px 15px rgba(0,0,0,.08)";

    }

});

/* ===========================================
   COUNTER ANIMATION
=========================================== */

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let current = 0;

        const increment = target / 100;

        const update = () => {

            current += increment;

            if (current < target) {

                counter.innerText = Math.floor(current);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        };

        update();

    });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const achievement = document.querySelector(".achievement");

    if (!achievement) return;

    const top = achievement.getBoundingClientRect().top;

    if (top < window.innerHeight - 100 && !counterStarted) {

        startCounter();

        counterStarted = true;

    }

});

/* ===========================================
   BACK TO TOP BUTTON
=========================================== */

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/* ===========================================
   SMOOTH SCROLL MENU
=========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/* ===========================================
   SCROLL ANIMATION
=========================================== */

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll(

    ".service-card,.success-card,.achievement-card,.about-image,.about-content,.vision-card,.process-card,.certificate-card,.contact-left,.contact-right"

).forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

/* ===========================================
   ACTIVE MENU
=========================================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ===========================================
   SIMPLE FORM VALIDATION
=========================================== */

const form = document.querySelector("form");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        alert("Thank you! Your message has been received. We will contact you shortly.");

        form.reset();

    });

}