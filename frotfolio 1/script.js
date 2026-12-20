
/* =====================================
   TR TOFAZZAL PORTFOLIO JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. SECTION ID SETUP
    ===================================== */

    const sections = {
        home: document.querySelector("#home"),
        about: document.querySelector(".about-section"),
        skills: document.querySelector(".tech-section"),
        experience: document.querySelector("#experience"),
        projects: document.querySelector(".portfolio"),
        services: document.querySelector(".services-section"),
        contact: document.querySelector(".contact-section")
    };

    // Automatically assign missing IDs
    Object.entries(sections).forEach(([id, section]) => {
        if (section && !section.id) {
            section.id = id;
        }
    });


    /* =====================================
       2. SMOOTH SCROLL NAVIGATION
    ===================================== */

    const navLinks = document.querySelectorAll(
        '.nav-link, .footer__nav a, a.logo[href="#home"], a[href="#about"], a[href="#projects"], a[href="#contact"], .scroll-hint'
    );

    navLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const href = this.getAttribute("href");

            if (!href || !href.startsWith("#")) return;

            const target = document.querySelector(href);

            if (!target) {
                e.preventDefault();
                return;
            }

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            // Update active menu
            document.querySelectorAll(".nav-link").forEach(nav => {
                nav.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-link[href="${href}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        });

    });


    /* =====================================
       3. ACTIVE NAVIGATION ON SCROLL
    ===================================== */

    const navigationLinks = document.querySelectorAll(".nav-link");

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navigationLinks.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${currentId}`) {
                        link.classList.add("active");
                    }

                });

            }

        });

    }, {
        root: null,
        threshold: 0,
        rootMargin: "-25% 0px -65% 0px"
    });

    Object.values(sections).forEach(section => {
        if (section) {
            sectionObserver.observe(section);
        }
    });


    /* =====================================
       4. DARK / LIGHT MODE
    ===================================== */

   let themebtn=document.getElementById("themeBtn")
   let style=document.getElementById("style")

   themeBtn.addEventListener("click",function(){

    let stylefile= style.getAttribute("href");
    console.log(stylefile)
    
    if(style.getAttribute("href")=="./style.css"){
        style.setAttribute("href", "./light.css")
    }else{
                style.setAttribute("href", "./style.css")

    }
 
   }); 


    /* =====================================
       5. PROJECT FILTER BUTTONS
    ===================================== */

    const filterButtons = document.querySelectorAll(".filter");
    const projectCards = document.querySelectorAll(".portfolio .card");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            const selectedFilter = this.dataset.filter;

            // Active button
            filterButtons.forEach(btn => {
                btn.classList.remove("is-active");
            });

            this.classList.add("is-active");

            // Filter projects
            projectCards.forEach(card => {

                const category = card.dataset.category;

                if (
                    selectedFilter === "all" ||
                    category === selectedFilter
                ) {

                    card.style.display = "";

                    requestAnimationFrame(() => {
                        card.style.opacity = "1";
                        card.style.transform = "translateY(0)";
                    });

                } else {

                    card.style.opacity = "0";
                    card.style.transform = "translateY(20px)";
                    card.style.display = "none";

                }

            });

        });

    });


    /* =====================================
       6. BACK TO TOP BUTTON
    ===================================== */

    const toTop = document.getElementById("toTop");

    if (toTop) {

        toTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       7. CONTACT FORM
    ===================================== */

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const project = document.getElementById("project").value;
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !project || !message) {

                formStatus.textContent = "Please fill in all fields.";
                return;

            }

            if (!document.getElementById("email").checkValidity()) {

                formStatus.textContent = "Please enter a valid email address.";
                return;

            }

            const subject = encodeURIComponent(
                `New Project Inquiry - ${project}`
            );

            const body = encodeURIComponent(
                `Hello Tofazzal,

Name: ${name}
Email: ${email}
Project Type: ${project}

Message:
${message}`
            );

            const mailtoLink =
                `mailto:trtofazzal719@gmail.com?subject=${subject}&body=${body}`;

            formStatus.textContent =
                "Opening your email application...";

            window.location.href = mailtoLink;

        });

    }


    /* =====================================
       8. CUSTOM CURSOR
    ===================================== */

    const cursor = document.querySelector("#cursor");

    if (cursor && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        window.addEventListener("mousemove", (e) => {

            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";

            cursor.classList.add("show");
            cursor.classList.add("is-visible");

        });

        window.addEventListener("mouseout", (e) => {

            if (!e.relatedTarget) {
                cursor.classList.remove("show");
                cursor.classList.remove("is-visible");
            }

        });

        const hoverElements = document.querySelectorAll(
            "a, button, .tech-card, .service-card, .card, input, textarea, select"
        );

        hoverElements.forEach(element => {

            element.addEventListener("mouseenter", () => {
                cursor.classList.add("hover");
                cursor.classList.add("is-hover");
            });

            element.addEventListener("mouseleave", () => {
                cursor.classList.remove("hover");
                cursor.classList.remove("is-hover");
            });

        });

    }


    /* =====================================
       9. PHOTO CARD 3D EFFECT
    ===================================== */

    const photoCard = document.getElementById("photoCard");

    if (
        photoCard &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {

        photoCard.addEventListener("mousemove", (e) => {

            const rect = photoCard.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 20;
            const rotateY = (x - centerX) / 20;

            photoCard.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        });

        photoCard.addEventListener("mouseleave", () => {

            photoCard.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg)";

        });

    }


    /* =====================================
       10. REVEAL ANIMATION
    ===================================== */

    const revealElements = document.querySelectorAll(
        ".about-section, .tech-section, .aetherium-realm, .portfolio, .services-section, .contact-section"
    );

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.08
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    /* =====================================
       11. CURRENT YEAR
    ===================================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =====================================
       12. PREVENT EMPTY PLACEHOLDER LINKS
    ===================================== */

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            e.preventDefault();

        });

    });


    /* =====================================
       13. HEADER SCROLL EFFECT
    ===================================== */

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (!header) return;

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }, { passive: true });


    console.log("TR TOFAZZAL Portfolio JavaScript Loaded Successfully!");

});
// ===========================================================
