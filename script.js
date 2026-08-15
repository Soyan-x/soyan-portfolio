/* =========================================
   SOYAN DEY — PORTFOLIO JAVASCRIPT
========================================= */


/* =========================================
   LOADING SCREEN
========================================= */

const loader =
    document.querySelector(".loader");


window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hide");

    }, 650);

});


/* =========================================
   MOBILE MENU
========================================= */

const nav =
    document.querySelector("nav");

const menuButton =
    document.querySelector(".menu-btn");


menuButton.addEventListener("click", () => {

    nav.classList.toggle("open");

});


/* CLOSE MENU AFTER CLICK */

document
    .querySelectorAll("nav a")
    .forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("open");

        });

    });


/* =========================================
   SCROLL REVEAL
========================================= */

const revealObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target
                        .classList
                        .add("visible");


                    revealObserver
                        .unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        revealObserver.observe(element);

    });


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const navLinks =
    document.querySelectorAll(
        "nav a"
    );


const sectionObserver =
    new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        link.classList.toggle(

                            "active",

                            link.getAttribute("href") ===
                            "#" + entry.target.id

                        );

                    });

                }

            });

        },

        {
            rootMargin:
                "-35% 0px -55% 0px"
        }

    );


sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =========================================
   NAVBAR SCROLL
========================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 30) {

            navbar.classList.add(
                "scrolled"
            );

        } else {

            navbar.classList.remove(
                "scrolled"
            );

        }

    }
);


/* =========================================
   MOUSE GLOW
========================================= */

const cursorGlow =
    document.querySelector(
        ".cursor-glow"
    );


window.addEventListener(
    "mousemove",
    event => {

        cursorGlow.style.left =
            event.clientX + "px";

        cursorGlow.style.top =
            event.clientY + "px";

    }
);


/* =========================================
   PROFILE CARD 3D EFFECT
========================================= */

const profileCard =
    document.querySelector(
        ".profile-card"
    );


window.addEventListener(
    "mousemove",
    event => {

        if (window.innerWidth < 900) {
            return;
        }


        const x =
            (
                window.innerWidth / 2 -
                event.clientX
            ) / 35;


        const y =
            (
                window.innerHeight / 2 -
                event.clientY
            ) / 35;


        profileCard.style.transform =

            `rotateY(${x}deg)
             rotateX(${y}deg)`;

    }
);


/* =========================================
   RESET CARD
========================================= */

document.addEventListener(
    "mouseleave",
    () => {

        profileCard.style.transform =
            "rotate(3deg)";

    }
);


/* =========================================
   FOOTER YEAR
========================================= */

document.getElementById(
    "year"
).textContent =
    new Date().getFullYear();