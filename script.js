// Navbar Background Change

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.background = "#020617";
    } else {
        navbar.style.background = "rgba(15,23,42,.95)";
    }

});


// Active Navigation Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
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


// Contact Form

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been sent.");

    form.reset();

});


// Fade Animation on Scroll

const revealElements = document.querySelectorAll("section");

window.addEventListener("scroll", reveal);

function reveal(){

    revealElements.forEach(element=>{

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            element.style.opacity="1";
            element.style.transform="translateY(0)";
            element.style.transition="0.8s";

        }else{

            element.style.opacity="0";
            element.style.transform="translateY(50px)";

        }

    });

}

reveal();

const text = "Front-End Web Developer";
const typing = document.getElementById("typing");

let index = 0;

function typeText() {

    if(index < text.length){
        typing.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeText,100);
    }
}

typeText();