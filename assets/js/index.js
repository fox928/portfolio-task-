 const themeTogglebutton = document.getElementById("theme-toggle-button");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");
const scrollTotop = document.getElementById("scroll-to-top");
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
const settingstoggle = document.getElementById("settings-toggle");   
const settingsSidebar = document.getElementById("settings-sidebar");
const themecolorsgrid = document.getElementById("theme-colors-grid");
const colorBtns = document.querySelectorAll(".color-btn");
const resetSettings = document.getElementById("reset-settings");
const closesettings = document.getElementById("close-settings");
const fontOptions = document.querySelectorAll(".font-option");
const testimonialsCarousel = document.getElementById("testimonials-carousel");
const testimonialCards = document.querySelectorAll(".testimonial-card");
const nextTestimonial = document.getElementById("next-testimonial");
const prevTestimonial = document.getElementById("prev-testimonial");
const carouselIndicators = document.querySelectorAll(".carousel-indicator");

let currentTestimonial = 0;

let saveFont = localStorage.getItem("fontsbody");

if (saveFont) {
    document.body.classList.remove("font-tajawal", "font-cairo", "font-alexandria");
    document.body.classList.add(saveFont);

    fontOptions.forEach(function (option) {
        option.classList.remove("active");

        if ("font-" + option.dataset.font === saveFont) {
            option.classList.add("active");
        }
    });
}

fontOptions.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
        let fonts = e.currentTarget.dataset.font;
        let fontClaas = "font-" + fonts;

        document.body.classList.remove("font-tajawal", "font-cairo", "font-alexandria");
        document.body.classList.add(fontClaas);

        localStorage.setItem("fontsbody", fontClaas);

        fontOptions.forEach(function (option) {
            option.classList.remove("active");
        });

        e.currentTarget.classList.add("active");
    });
});

let bodyColore = localStorage.getItem("bodythmes");

if (bodyColore === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

themeTogglebutton.addEventListener("click", function () {
    document.documentElement.classList.toggle("dark");

    if (document.documentElement.classList.contains("dark")) {
        localStorage.setItem("bodythmes", "dark");
    } else {
        localStorage.setItem("bodythmes", "light");
    }
});

let savedColor = localStorage.getItem("primaryColor");

if (savedColor) {
    document.documentElement.style.setProperty("--color-primary", savedColor);
    document.documentElement.style.setProperty("--primary-color", savedColor);

    colorBtns.forEach(function (btn) {
        btn.classList.remove("active");

        if (btn.dataset.primary === savedColor) {
            btn.classList.add("active");
        }
    });
}

window.addEventListener("scroll", function () {
    sections.forEach(function (section) {
        let sectionTop = section.offsetTop;
        let sectionHeight = section.offsetHeight;
        let sectionBottom = sectionTop + sectionHeight;

        if (window.scrollY + 120 >= sectionTop && window.scrollY + 120 < sectionBottom) {
            let sectionId = section.getAttribute("id");
            let activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

            navLinks.forEach(function (Links) {
                Links.classList.remove("active");
            });

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }
    });
});

window.addEventListener("scroll", function () {
    if (window.scrollY >= 300) {
        scrollTotop.style.display = "flex";
        scrollTotop.classList.remove("opacity-0", "invisible");
    } else {
        scrollTotop.classList.add("opacity-0", "invisible");
    }
});

scrollTotop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
        let currentBtn = e.currentTarget;
        let filterValue = currentBtn.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active2");
        });

        currentBtn.classList.add("active2");

        portfolioItems.forEach(function (item) {
            if (filterValue === "all" || item.dataset.category === filterValue) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
});

settingstoggle.addEventListener("click", function () {
    if (settingsSidebar.classList.contains("translate-x-full")) {
        settingsSidebar.classList.remove("translate-x-full");
        settingsSidebar.classList.add("translate-x-0");
    } else if (settingsSidebar.classList.contains("translate-x-0")) {
        settingsSidebar.classList.remove("translate-x-0");
        settingsSidebar.classList.add("translate-x-full");
    }
});

colorBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
        colorBtns.forEach(function (btncomeback) {
            btncomeback.classList.remove("active");
        });

        let btnChange = e.currentTarget.dataset.primary;

        document.documentElement.style.setProperty("--primary-color", btnChange);
        document.documentElement.style.setProperty("--color-primary", btnChange);

        localStorage.setItem("primaryColor", btnChange);

        e.currentTarget.classList.add("active");
    });
});

resetSettings.addEventListener("click", function () {
    localStorage.removeItem("primaryColor");
    localStorage.removeItem("fontsbody");

    document.documentElement.style.setProperty("--color-primary", "#6366f1");
    document.documentElement.style.setProperty("--primary-color", "#6366f1");

    colorBtns.forEach(function (btn) {
        btn.classList.remove("active");

        if (btn.dataset.primary === "#6366f1") {
            btn.classList.add("active");
        }
    });

    document.body.classList.remove("font-tajawal", "font-cairo", "font-alexandria");
    document.body.classList.add("font-tajawal");

    fontOptions.forEach(function (option) {
        option.classList.remove("active");

        if (option.dataset.font === "tajawal") {
            option.classList.add("active");
        }
    });
});
closesettings.addEventListener("click", function () {
    settingsSidebar.classList.add("translate-x-full");
});

function getVisibleCards() {
    if (window.innerWidth >= 1024) {
        return 3;
    } else if (window.innerWidth >= 640) {
        return 2;
    } else {
        return 1;
    }
}

function updateTestimonialsCarousel() {
    let visibleCards = getVisibleCards();
    let maxIndex = testimonialCards.length - visibleCards;

    if (currentTestimonial > maxIndex) {
        currentTestimonial = maxIndex;
    }

    if (currentTestimonial < 0) {
        currentTestimonial = 0;
    }

    let moveValue = currentTestimonial * (100 / visibleCards);

    testimonialsCarousel.style.transform = `translateX(${moveValue}%)`;

    carouselIndicators.forEach(function (indicator) {
        indicator.classList.remove("bg-accent");
        indicator.classList.add("bg-slate-400", "dark:bg-slate-600");
        indicator.setAttribute("aria-selected", "false");
    });

    if (carouselIndicators[currentTestimonial]) {
        carouselIndicators[currentTestimonial].classList.add("bg-accent");
        carouselIndicators[currentTestimonial].classList.remove("bg-slate-400", "dark:bg-slate-600");
        carouselIndicators[currentTestimonial].setAttribute("aria-selected", "true");
    }
}

nextTestimonial.addEventListener("click", function () {
    let visibleCards = getVisibleCards();
    let maxIndex = testimonialCards.length - visibleCards;

    currentTestimonial++;

    if (currentTestimonial > maxIndex) {
        currentTestimonial = 0;
    }

    updateTestimonialsCarousel();
});

prevTestimonial.addEventListener("click", function () {
    let visibleCards = getVisibleCards();
    let maxIndex = testimonialCards.length - visibleCards;

    currentTestimonial--;

    if (currentTestimonial < 0) {
        currentTestimonial = maxIndex;
    }

    updateTestimonialsCarousel();
});

carouselIndicators.forEach(function (indicator) {
    indicator.addEventListener("click", function (e) {
        currentTestimonial = Number(e.currentTarget.dataset.index);
        updateTestimonialsCarousel();
    });
});

window.addEventListener("resize", function () {
    updateTestimonialsCarousel();
});

updateTestimonialsCarousel();