// ======================================
// THARUN M PORTFOLIO
// script.js
// ======================================

// ---------- Smooth Scroll ----------

document.querySelectorAll('nav a').forEach(link=>{

link.addEventListener('click',e=>{

e.preventDefault();

const target=document.querySelector(link.getAttribute('href'));

if(target){

target.scrollIntoView({

behavior:'smooth'

});

}

});

});

// ---------- Active Navigation ----------

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ---------- Scroll Animation ----------

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

// ---------- Back To Top ----------

const topButton=document.createElement("button");

topButton.id="topButton";

topButton.innerHTML="↑";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topButton.style.display="block";

}else{

topButton.style.display="none";

}

});

topButton.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ---------- Typing Effect ----------

const typingText=[

"Software Developer",

"Web Developer",

"Problem Solver",

"Computer Science Student"

];

let wordIndex=0;

let charIndex=0;

const typingElement=document.querySelector(".hero-content h2");

function typeEffect(){

if(!typingElement)return;

typingElement.textContent=typingText[wordIndex].substring(0,charIndex++);

if(charIndex<=typingText[wordIndex].length){

setTimeout(typeEffect,100);

}else{

setTimeout(eraseEffect,1800);

}

}

function eraseEffect(){

typingElement.textContent=typingText[wordIndex].substring(0,charIndex--);

if(charIndex>=0){

setTimeout(eraseEffect,40);

}else{

wordIndex++;

if(wordIndex>=typingText.length){

wordIndex=0;

}

setTimeout(typeEffect,300);

}

}

typeEffect();

console.log("Portfolio Loaded");
// ======================================
// LOAD SKILLS
// ======================================

fetch("data/skills.json")

.then(response => response.json())

.then(skills => {

    const container = document.getElementById("skills-container");

    if (!container) return;

    container.innerHTML = "";

    skills.forEach(skill => {

        container.innerHTML += `

            <div class="card">

                <h3>${skill.name}</h3>

                <div class="progress">

                    <span style="width:${skill.level}%"></span>

                </div>

                <p>${skill.level}%</p>

            </div>

        `;

    });

})

.catch(error => console.log("Skills Error:", error));


// ======================================
// LOAD PROJECTS
// ======================================

fetch("data/projects.json")

.then(response => response.json())

.then(projects => {

    const container = document.getElementById("projects-container");

    if (!container) return;

    container.innerHTML = "";

    projects.forEach(project => {

        container.innerHTML += `

            <div class="card">

                <img src="${project.image}"

                     class="project-image"

                     alt="${project.title}">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <p><strong>${project.technology}</strong></p>

                <div class="project-buttons">

                    <a href="${project.github}" target="_blank">

                        <button>GitHub</button>

                    </a>

                    <a href="${project.live}" target="_blank">

                        <button>Live Demo</button>

                    </a>

                </div>

            </div>

        `;

    });

})

.catch(error => console.log("Projects Error:", error));


// ======================================
// LOAD CERTIFICATES
// ======================================

fetch("data/certificates.json")

.then(response => response.json())

.then(certificates => {

    const container = document.getElementById("certificates-container");

    if (!container) return;

    container.innerHTML = "";

    certificates.forEach(certificate => {

        container.innerHTML += `

            <div class="card">

                <img src="${certificate.image}"

                     class="certificate-image"

                     alt="${certificate.title}">

                <h3>${certificate.title}</h3>

                <p>${certificate.organization}</p>

            </div>

        `;

    });

})

.catch(error => console.log("Certificates Error:", error));


// ======================================
// LOAD GALLERY
// ======================================

fetch("data/gallery.json")

.then(response => response.json())

.then(images => {

    const container = document.getElementById("gallery-container");

    if (!container) return;

    container.innerHTML = "";

    images.forEach(image => {

        container.innerHTML += `

            <img src="${image.image}"

                 class="gallery-image"

                 alt="Gallery Image">

        `;

    });

})

.catch(error => console.log("Gallery Error:", error));


// ======================================
// GALLERY LIGHTBOX
// ======================================

document.addEventListener("click", function(e){

    if(e.target.classList.contains("gallery-image") ||

       e.target.classList.contains("certificate-image")){

        const overlay=document.createElement("div");

        overlay.style.position="fixed";

        overlay.style.left="0";

        overlay.style.top="0";

        overlay.style.width="100%";

        overlay.style.height="100%";

        overlay.style.background="rgba(0,0,0,.8)";

        overlay.style.display="flex";

        overlay.style.justifyContent="center";

        overlay.style.alignItems="center";

        overlay.style.zIndex="9999";

        const img=document.createElement("img");

        img.src=e.target.src;

        img.style.maxWidth="90%";

        img.style.maxHeight="90%";

        img.style.borderRadius="15px";

        overlay.appendChild(img);

        overlay.onclick=()=>overlay.remove();

        document.body.appendChild(overlay);

    }

});
// ======================================
// DARK / LIGHT MODE
// ======================================

const themeButton = document.createElement("button");

themeButton.innerHTML = "🌙";

themeButton.id = "themeButton";

themeButton.style.position = "fixed";
themeButton.style.bottom = "100px";
themeButton.style.right = "30px";
themeButton.style.width = "55px";
themeButton.style.height = "55px";
themeButton.style.borderRadius = "50%";
themeButton.style.border = "none";
themeButton.style.cursor = "pointer";
themeButton.style.fontSize = "20px";
themeButton.style.background = "#1A73E8";
themeButton.style.color = "#fff";
themeButton.style.boxShadow = "0 10px 25px rgba(0,0,0,.2)";
themeButton.style.zIndex = "999";

document.body.appendChild(themeButton);

let darkMode = false;

themeButton.addEventListener("click", () => {

    darkMode = !darkMode;

    if (darkMode) {

        document.documentElement.style.setProperty("--background", "#0F172A");
        document.documentElement.style.setProperty("--surface", "#1E293B");
        document.documentElement.style.setProperty("--text", "#F8FAFC");
        document.documentElement.style.setProperty("--text-light", "#CBD5E1");
        document.documentElement.style.setProperty("--border", "#334155");

        themeButton.innerHTML = "☀️";

    } else {

        document.documentElement.style.setProperty("--background", "#F8F9FA");
        document.documentElement.style.setProperty("--surface", "#FFFFFF");
        document.documentElement.style.setProperty("--text", "#202124");
        document.documentElement.style.setProperty("--text-light", "#5F6368");
        document.documentElement.style.setProperty("--border", "#E8EAED");

        themeButton.innerHTML = "🌙";

    }

});

// ======================================
// LOADING SCREEN
// ======================================

const loader = document.createElement("div");

loader.id = "loader";

loader.style.position = "fixed";
loader.style.left = "0";
loader.style.top = "0";
loader.style.width = "100%";
loader.style.height = "100%";
loader.style.background = "#FFFFFF";
loader.style.display = "flex";
loader.style.alignItems = "center";
loader.style.justifyContent = "center";
loader.style.fontSize = "24px";
loader.style.fontWeight = "700";
loader.style.color = "#1A73E8";
loader.style.zIndex = "10000";

loader.innerHTML = "Loading Portfolio...";

document.body.appendChild(loader);

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.transition = ".5s";

        setTimeout(() => {

            loader.remove();

        }, 500);

    }, 600);

});

// ======================================
// FADE IN CARDS
// ======================================

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = ".6s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0)";

    }, index * 150);

});

// ======================================
// CURRENT YEAR
// ======================================

const footer = document.querySelector("footer p");

if (footer) {

    footer.innerHTML =
        `© ${new Date().getFullYear()} Tharun M | All Rights Reserved`;

}

// ======================================
// CONSOLE MESSAGE
// ======================================

console.log("%cWelcome to Tharun M Portfolio",
"color:#1A73E8;font-size:18px;font-weight:bold;");

console.log("%cDesigned and Developed by Tharun M",
"color:#34A853;font-size:14px;");

// ======================================
// FINISHED
// ======================================

console.log("Portfolio Loaded Successfully");