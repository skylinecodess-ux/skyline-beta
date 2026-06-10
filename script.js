// ================================
// SKYLINE CODES
// script.js
// ================================

// NAVBAR AO ROLAR

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "rgba(5,7,13,.98)";
        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.25)";

    }else{

        header.style.background =
        "rgba(5,7,13,.85)";

        header.style.boxShadow = "none";

    }

});

// ================================
// SCROLL SUAVE
// ================================

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth",
                block:"start"
            });

        }

    });

});

// ================================
// ANIMAÇÃO DOS CARDS
// ================================

const animatedElements = document.querySelectorAll(
`
.service-card,
.portfolio-card,
.process-card,
.contact-card,
.faq-item
`
);

const revealObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},

{
    threshold:0.15
}

);

animatedElements.forEach(el=>{

    el.style.opacity = "0";

    el.style.transform =
    "translateY(40px)";

    el.style.transition =
    "all .8s ease";

    revealObserver.observe(el);

});

// ================================
// FAQ INTERATIVO
// ================================

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const title =
    item.querySelector("h3");

    const content =
    item.querySelector("p");

    content.style.display = "none";

    title.style.cursor = "pointer";

    title.addEventListener("click",()=>{

        const aberto =
        content.style.display === "block";

        document
        .querySelectorAll(".faq-item p")
        .forEach(p=>{

            p.style.display = "none";

        });

        if(!aberto){

            content.style.display = "block";

        }

    });

});

// ================================
// EFEITO NOS BOTÕES
// ================================

const buttons =
document.querySelectorAll(
".btn-primary, .btn-secondary, .portfolio-btn"
);

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform =
        "translateY(-4px)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform =
        "translateY(0px)";

    });

});

// ================================
// LOGO FLUTUANTE
// ================================

const heroLogo =
document.querySelector(
".hero-logo img"
);

if(heroLogo){

    window.addEventListener(
    "mousemove",
    (e)=>{

        const x =
        (window.innerWidth/2 - e.pageX)
        / 45;

        const y =
        (window.innerHeight/2 - e.pageY)
        / 45;

        heroLogo.style.transform =
        `translate(${x}px, ${y}px)`;

    });

}

// ================================
// CONTADORES
// ================================

function animateCounter(
element,
finalValue,
suffix = ""
){

    let current = 0;

    const increment =
    finalValue / 40;

    const timer =
    setInterval(()=>{

        current += increment;

        if(current >= finalValue){

            current = finalValue;

            clearInterval(timer);

        }

        element.textContent =
        Math.floor(current) + suffix;

    },25);

}

const stats =
document.querySelectorAll(
".stat h3"
);

if(stats.length >= 2){

    let statsExecuted = false;

    const statsObserver =
    new IntersectionObserver(

    entries=>{

        entries.forEach(entry=>{

            if(
                entry.isIntersecting &&
                !statsExecuted
            ){

                statsExecuted = true;

                animateCounter(
                    stats[0],
                    24,
                    "h"
                );

                animateCounter(
                    stats[1],
                    100,
                    "%"
                );

            }

        });

    },

    {
        threshold:0.5
    }

    );

    statsObserver.observe(
    stats[0]
    );

}

// ================================
// PARALLAX HERO
// ================================

const hero =
document.querySelector(".hero");

window.addEventListener(
"scroll",
()=>{

    const scroll =
    window.pageYOffset;

    if(hero){

        hero.style.backgroundPositionY =
        scroll * 0.3 + "px";

    }

});

// ================================
// PRELOADER SUAVE
// ================================

window.addEventListener(
"load",
()=>{

    document.body.style.opacity = "0";

    setTimeout(()=>{

        document.body.style.transition =
        "opacity .7s ease";

        document.body.style.opacity = "1";

    },100);

});

// ================================
// DESTACAR LINK ATIVO
// ================================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener(
"scroll",
()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop;

        if(
            pageYOffset >=
            sectionTop - 150
        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            ===
            "#" + current
        ){

            link.classList.add("active");

        }

    });

});

// ================================
// CONSOLE
// ================================

console.log(`
=========================================
           SKYLINE CODES
=========================================

Instagram:
https://www.instagram.com/skyline.codes/

Email:
skylinecodess@gmail.com

WhatsApp:
+55 51 99009-5605

=========================================
`);