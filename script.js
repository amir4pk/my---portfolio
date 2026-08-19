// ===============================
// PORTFOLIO FILTER
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        portfolioItems.forEach((item) => {

            const category = item.getAttribute("data-category");

            if (filter === "all" || category === filter) {

                item.style.display = "block";

                setTimeout(() => {
                    item.style.opacity = "1";
                    item.style.transform = "translateY(0)";
                }, 50);

            } else {

                item.style.opacity = "0";
                item.style.transform = "translateY(20px)";

                setTimeout(() => {
                    item.style.display = "none";
                }, 300);

            }

        });

    });

});


// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const button = contactForm.querySelector("button");

    button.innerHTML = "MESSAGE SENT ✓";

    button.style.background = "#ffffff";

    setTimeout(() => {

        button.innerHTML =
            'SEND MESSAGE <i class="bi bi-arrow-up-right"></i>';

        button.style.background = "";

        contactForm.reset();

    }, 3000);

});


// ===============================
// NAVBAR ACTIVE LINK
// ===============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ===============================
// IMAGE REVEAL ON SCROLL
// ===============================

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .about-content"
);

const revealObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.1
    }
);

revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// ===============================
// CURSOR GLOW
// ===============================

const cursorGlow = document.createElement("div");

cursorGlow.classList.add("cursor-glow");

document.body.appendChild(cursorGlow);

document.addEventListener("mousemove", (e) => {

    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";

});