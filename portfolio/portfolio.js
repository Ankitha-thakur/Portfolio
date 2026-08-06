// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});


// ==========================
// ACTIVE NAVIGATION
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop-120;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});


// ==========================
// DARK / LIGHT MODE
// ==========================

const themeBtn = document.getElementById("themeToggle");

const body = document.body;


// Load Saved Theme

if(localStorage.getItem("theme")==="light"){

    body.classList.add("light");

    themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}


themeBtn.addEventListener("click",()=>{

    body.classList.toggle("light");

    if(body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","dark");

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});



// ==========================
// SCROLL PROGRESS BAR
// ==========================

window.addEventListener("scroll",()=>{

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =

    document.documentElement.scrollHeight -

    document.documentElement.clientHeight;

    const progress =

    (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width =

    progress + "%";

});



// ==========================
// SCROLL TO TOP BUTTON
// ==========================

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});


topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});



// ==========================
// REVEAL ANIMATION
// ==========================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});


document.querySelectorAll(

".card,.skill-card,.project-card,.timeline-item,form"

).forEach(el=>{

    el.classList.add("hidden");

    observer.observe(el);

});



// ==========================
// CONTACT FORM
// ==========================

const form = document.querySelector("form");

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    alert("✅ Thank you! Your message has been received.");

    form.reset();

});



// ==========================
// HEADER SHADOW
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.2)";

    }

    else{

        header.style.boxShadow="none";

    }

});



// ==========================
// TYPING EFFECT
// ==========================

const roles = [

"Java Full Stack Developer",

"Java Developer",

"Frontend Developer",

"Backend Developer"

];

const roleElement = document.querySelector(".home-content h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const current = roles[roleIndex];

    if(!deleting){

        roleElement.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1200);

            return;

        }

    }

    else{

        roleElement.textContent = current.substring(0,charIndex--);

        if(charIndex===0){

            deleting=false;

            roleIndex=(roleIndex+1)%roles.length;

        }

    }

    setTimeout(typeEffect,deleting?40:100);

}

typeEffect();



// ==========================
// CONSOLE MESSAGE
// ==========================

console.log("%cWelcome to Ankitha Portfolio 🚀",

"color:#6366f1;font-size:18px;font-weight:bold");