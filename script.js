/* ========= LOADER ========= */

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
        loader.style.transition = "0.5s ease";
    }, 1100);
});


/* ========= MOBILE MENU ========= */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuBtn.innerHTML = navLinks.classList.contains("active")
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });
}


/* ========= GSAP HERO ANIMATION ========= */

if (typeof gsap !== "undefined") {

    gsap.from(".logo", {
        y: -50,
        opacity: 0,
        duration: 1
    });

    gsap.from(".nav-links li", {
        y: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.2
    });

    gsap.from(".hero-tag", {
        x: -80,
        opacity: 0,
        duration: 1,
        delay: 0.5
    });

    gsap.from(".hero-content h1", {
        x: -80,
        opacity: 0,
        duration: 1,
        delay: 0.7
    });

    gsap.from(".hero-content p", {
        x: -80,
        opacity: 0,
        duration: 1,
        delay: 0.9
    });

    gsap.from(".hero-buttons", {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 1.1
    });

    gsap.from(".music-circle", {
        scale: 0,
        opacity: 0,
        duration: 1.2,
        delay: 1
    });
}

/* ========= SERVICE DETAILS MODAL ========= */

const serviceDetails = {
    birthday: {
        title: 'Birthday Songs',
        points: [
            'Personalized lyrics tailored to the recipient.',
            'Custom melody and arrangement to match the emotion of the day.',
            'Multiple genres available: pop, acoustic, EDM, ballad, and more.',
            'Voice lead or instrumental version options.',
            'Quick delivery as MP3/WAV and optional video clip.',
            'Perfect for gifts, anniversaries, and surprise celebrations.'
        ]
    },
    production: {
        title: 'Music Production',
        points: [
            'Full production from demo concept to final track.',
            'Professional layering, arrangement, and sound design.',
            'Collaboration on melody, lyrics, and song structure.',
            'Revision rounds until the track sounds right.',
            'Export-ready stems and session files available.',
            'Creative direction for mood, tempo, and atmosphere.'
        ]
    },
    mixing: {
        title: 'Mixing & Mastering',
        points: [
            'Balance and clarity across vocals and instruments.',
            'Professional EQ, compression, reverb, and stereo width.',
            'Mastering for streaming, radio, or high-quality release.',
            'Loudness optimization with reference listening.',
            'Delivery in WAV, MP3, or custom formats.',
            'Final polish to make your song sound industry ready.'
        ]
    }
};

function openServiceModal(key){
    const modal = document.getElementById('service-modal');
    const title = document.getElementById('modal-title');
    const list = document.getElementById('modal-list');
    const data = serviceDetails[key];
    if(!data) return;
    title.textContent = data.title;
    list.innerHTML = '';
    data.points.forEach(pt => {
        const li = document.createElement('li');
        li.textContent = pt;
        list.appendChild(li);
    });
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
}

function closeServiceModal(){
    const modal = document.getElementById('service-modal');
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
}

document.addEventListener('click', (e) => {
    const lm = e.target.closest('.learn-more');
    if(lm){
        const key = lm.getAttribute('data-service');
        openServiceModal(key);
    }
    if(e.target.matches('.modal-close') || e.target.dataset.close !== undefined){
        closeServiceModal();
    }
});

document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeServiceModal();
});


/* ========= BOOKING FORM SEND TO EMAIL ========= */

const bookingForm = document.querySelector(".contact-form form");

if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const fullName = bookingForm.querySelector('input[type="text"]')?.value.trim() || "";
        const emailAddress = bookingForm.querySelector('input[type="email"]')?.value.trim() || "";
        const phoneNumber = bookingForm.querySelector('input[type="tel"]')?.value.trim() || "";
        const serviceNeeded = bookingForm.querySelector('select')?.value.trim() || "";
        const projectDetails = bookingForm.querySelector('textarea')?.value.trim() || "";

        if (!fullName || !emailAddress || !phoneNumber || !serviceNeeded || !projectDetails) {
            alert("Please fill in all booking details before sending.");
            return;
        }

        const recipientEmail = "dhanushdhanush19249@gmail.com";
        const subject = `Booking Request from ${fullName}`;
        const body = [
            "New booking request from DJush Huhan website:",
            `Name: ${fullName}`,
            `Email: ${emailAddress}`,
            `Phone: ${phoneNumber}`,
            `Service Needed: ${serviceNeeded}`,
            `Project Details: ${projectDetails}`
        ].join("\n");

        const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        const openedWindow = window.open(mailtoUrl, "_self");

        if (!openedWindow) {
            window.location.href = mailtoUrl;
        }

        bookingForm.reset();
    });
}


/* ========= SCROLL REVEAL ========= */

const revealElements = document.querySelectorAll(
    ".about-card, .service-card, .why-card, .testimonial-card, .insta-box"
);

function revealOnScroll() {

    revealElements.forEach((element) => {

        const top = element.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";
        }
    });
}

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "0.8s ease";
});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* ========= FLOATING PARTICLES ========= */

const particleContainer = document.querySelector(".particles");

if (particleContainer) {

    for (let i = 0; i < 30; i++) {

        const particle = document.createElement("span");

        const size = Math.random() * 8 + 4;

        particle.style.position = "absolute";
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.background = "rgba(255,45,149,0.35)";
        particle.style.borderRadius = "50%";

        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        particle.style.animation = `
            floatParticle
            ${Math.random() * 10 + 8}s
            linear infinite
        `;

        particleContainer.appendChild(particle);
    }

    const style = document.createElement("style");

    style.innerHTML = `
        @keyframes floatParticle {

            0%{
                transform:translateY(0);
                opacity:0;
            }

            20%{
                opacity:1;
            }

            100%{
                transform:translateY(-250px);
                opacity:0;
            }
        }
    `;

    document.head.appendChild(style);
}


/* ========= MUSIC SYMBOLS ON SCROLL ========= */

const musicSymbolsContainer = document.querySelector(".music-symbols");

if (musicSymbolsContainer) {
    const symbols = ["♪", "♫", "♩", "♬"];

    function createMusicSymbol() {
        const symbol = document.createElement("span");
        symbol.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        const left = Math.random() * 100;
        const size = Math.random() * 20 + 18;
        const delay = Math.random() * 5;
        const duration = Math.random() * 6 + 6;

        symbol.style.left = `${left}%`;
        symbol.style.fontSize = `${size}px`;
        symbol.style.animationDuration = `${duration}s`;
        symbol.style.animationDelay = `${delay}s`;
        symbol.style.opacity = "0";

        musicSymbolsContainer.appendChild(symbol);

        setTimeout(() => {
            symbol.remove();
        }, (duration + delay) * 1000 + 1000);
    }

    function spawnSymbols() {
        for (let i = 0; i < 2; i++) {
            createMusicSymbol();
        }
    }

    let lastScrollTime = 0;

    window.addEventListener("scroll", () => {
        const now = Date.now();
        if (window.scrollY > 100 && now - lastScrollTime > 600) {
            spawnSymbols();
            lastScrollTime = now;
        }
    });

    spawnSymbols();
}


/* ========= MUSIC ICON ROTATION ========= */

const musicCircle = document.querySelector(".music-circle");

if (musicCircle) {

    setInterval(() => {

        musicCircle.style.transform = "rotate(360deg)";

        setTimeout(() => {
            musicCircle.style.transform = "";
        }, 2000);

    }, 6000);
}


/* ========= ACTIVE NAVIGATION ========= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("class");
        }
    });

    navItems.forEach((link) => {

        link.classList.remove("active");

        if (
            current &&
            link.getAttribute("href").includes(current)
        ) {

            link.classList.add("active");
        }
    });
});


/* ========= TESTIMONIAL AUTO GLOW ========= */

const testimonials = document.querySelectorAll(".testimonial-card");

let testimonialIndex = 0;

if (testimonials.length > 0) {

    setInterval(() => {

        testimonials.forEach((card) => {

            card.style.boxShadow = "";
        });

        testimonials[testimonialIndex].style.boxShadow =
            "0 0 30px rgba(255,45,149,0.4)";

        testimonialIndex++;

        if (testimonialIndex >= testimonials.length) {

            testimonialIndex = 0;
        }

    }, 3000);
}


/* ========= BUTTON RIPPLE EFFECT ========= */

const buttons = document.querySelectorAll(
    ".btn-primary, .btn-secondary"
);

buttons.forEach((button) => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.position = "absolute";
        ripple.style.width = "20px";
        ripple.style.height = "20px";

        ripple.style.background = "rgba(255,255,255,0.5)";
        ripple.style.borderRadius = "50%";

        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;

        ripple.style.transform = "translate(-50%, -50%)";
        ripple.style.animation = "ripple 0.6s linear";

        this.style.position = "relative";
        this.style.overflow = "hidden";

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});


/* Ripple Animation */

const rippleStyle = document.createElement("style");

rippleStyle.innerHTML = `
    @keyframes ripple {

        from{
            opacity:1;
            transform:translate(-50%,-50%) scale(0);
        }

        to{
            opacity:0;
            transform:translate(-50%,-50%) scale(10);
        }
    }
`;

document.head.appendChild(rippleStyle);


/* ========= CONSOLE MESSAGE ========= */

console.log(`
🎵 DJush Huhan
Every Beat Tells A Story ❤️

Music Producer • Lyricist • Original Beat Creator
Instagram: @djush_beat
`);
