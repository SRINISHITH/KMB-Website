/* ================= HAMBURGER MENU ================= */



const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");

if (toggle) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}


/* ================= SCROLL TO TOP ================= */
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ================= HEADER SCROLL EFFECT ================= */
window.addEventListener("scroll", () => {
    document.querySelector("header").classList.toggle(
        "scrolled",
        window.scrollY > 50
    );
});

/* ================= SCROLL ANIMATION ================= */
const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right');

function showOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    animatedElements.forEach(el => {
        if (el.getBoundingClientRect().top < triggerBottom) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);

/* ================= FOOTER REVEAL ================= */
window.addEventListener("scroll", () => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const scrollPosition = window.innerHeight + window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= pageHeight - 60) {
        footer.classList.add("show-footer");
    }
});

// ===== Stats Counter Animation =====
const stats = document.querySelectorAll('.stat');

const observerOptions = { threshold: 0.4 };

const animateCount = (entry) => {
    const stat = entry.target;
    const number = stat.querySelector('h4');
    const target = +number.dataset.target;
    let count = 0;
    const increment = target / 100; // speed of counting

    const update = () => {
        count += increment;
        if(count < target){
            number.innerText = Math.ceil(count);
            requestAnimationFrame(update);
        } else {
            number.innerText = target;
        }
    }

    update();
    stat.classList.add('show'); // triggers pop animation
};

const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            animateCount(entry);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

stats.forEach(stat => statsObserver.observe(stat));


// Count-Up Animation for Stats
const counters = document.querySelectorAll('.stat-card h4');
const speed = 200; // lower = faster

counters.forEach(counter => {
    const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const increment = target / speed;

        if(count < target) {
            counter.innerText = Math.ceil(count + increment);
            requestAnimationFrame(updateCount);
        } else {
            counter.innerText = target;
        }
    };

    // Trigger only when the stats section is visible
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                updateCount();
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(counter);
});


document.addEventListener("DOMContentLoaded", function() {
    // Scroll animation
    const cards = document.querySelectorAll(".zigzag-card");

    cards.forEach((card, index) => {
        if (index % 2 === 0) {
            card.classList.add("slide-left");
        } else {
            card.classList.add("slide-right");
        }
    });

    function revealCards() {
        const windowHeight = window.innerHeight;
        cards.forEach((card) => {
            const cardTop = card.getBoundingClientRect().top;
            if (cardTop < windowHeight - 100) {
                card.classList.add("visible");
            }
        });
    }

    window.addEventListener("scroll", revealCards);
    revealCards(); // trigger on page load

    // More Services button
    const moreBtn = document.getElementById("more-btn");
    const moreSection = document.getElementById("more-services");

    moreBtn.addEventListener("click", () => {
        moreSection.style.display = "block";
        revealCards(); // animate newly shown cards
        moreBtn.style.display = "none"; // hide button
        window.scrollTo({
            top: moreSection.offsetTop - 50,
            behavior: 'smooth'
        });
    });
});




const cards = document.querySelectorAll('.value-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Animate only once
        }
    });
}, { threshold: 0.3 });

// Staggered animation
cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.3}s`;
    observer.observe(card);
});

//tab

const tabs = document.querySelectorAll('.tab-btn');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {

        tabs.forEach(btn => btn.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');

    });
});










