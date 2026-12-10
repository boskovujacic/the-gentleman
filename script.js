
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main section");

function updateActiveLink() {
    let currentSection = "";

    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);

window.addEventListener("load", updateActiveLink);

updateActiveLink();

let currentImageIndex = 0;

function openLightbox(image) {
    const images = document.querySelectorAll(".gallery-item img");

    currentImageIndex = Array.from(images).indexOf(image);

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;

    lightbox.style.display = "flex";

    requestAnimationFrame(() => {
        lightbox.classList.add("show");
    });
}

function closeLightbox(event) {
    if (event) {
        event.stopPropagation();
    }

    const lightbox = document.getElementById("lightbox");

    lightbox.classList.remove("show");

    setTimeout(() => {
        lightbox.style.display = "none";
    }, 300);
}

function changeImage(direction, event) {
    if (event) {
        event.stopPropagation();
    }

    const images = document.querySelectorAll(".gallery-item img");

    currentImageIndex += direction;

    if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }

    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    }

    const lightboxImage = document.getElementById("lightbox-image");

    lightboxImage.classList.remove("lightbox-image-next", "lightbox-image-prev");

    lightboxImage.src = images[currentImageIndex].src;
    lightboxImage.alt = images[currentImageIndex].alt;

    void lightboxImage.offsetWidth;

    if (direction === 1) {
        lightboxImage.classList.add("lightbox-image-next");
    } else {
        lightboxImage.classList.add("lightbox-image-prev");
    }
}

document.addEventListener("keydown", function(event) {
    const lightbox = document.getElementById("lightbox");

    if (lightbox.style.display !== "flex") {
        return;
    }

    if (event.key === "ArrowRight") {
        changeImage(1, event);
    }

    if (event.key === "ArrowLeft") {
        changeImage(-1, event);
    }

    if (event.key === "Escape") {
        closeLightbox();
    }
});

const aboutSection = document.querySelector(".about");

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            aboutSection.classList.add("about-visible");
            aboutObserver.unobserve(aboutSection);
        }
    });
}, {
    threshold: 0.3
});

aboutObserver.observe(aboutSection);

const header = document.querySelector(".header");

function updateHeader() {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateHeader);
window.addEventListener("load", updateHeader);
updateHeader();

const serviceCards = document.querySelectorAll(".service-card");

const servicesObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${index * 0.15}s`;
            entry.target.classList.add("service-visible");
            servicesObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

serviceCards.forEach(card => {
    servicesObserver.observe(card);
});

const contactSection = document.querySelector(".contact");

const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            contactSection.classList.add("contact-visible");
            contactObserver.unobserve(contactSection);
        }
    });
}, {
    threshold: 0.2
});

contactObserver.observe(contactSection);

const bookingDate = document.getElementById("booking-date");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

bookingDate.min = localDate;

const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");

bookingForm.addEventListener("submit", async function(event) {
    if (bookingForm.dataset.sending === "true") {
    return;
    }

    bookingForm.dataset.sending = "true";
    event.preventDefault();

    const submitButton = bookingForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    submitButton.textContent = "Slanje...";

    try {
        const response = await fetch(bookingForm.action, {
            method: "POST",
            body: new FormData(bookingForm),
            headers: {
                "Accept": "application/json"
            }
        });

       if (response.ok) {
    bookingMessage.textContent =
        "✓ Zahtjev je uspješno poslat! Kontaktiraćemo te radi potvrde termina.";

    bookingMessage.classList.remove("error");
    bookingMessage.classList.add("success");

    bookingForm.reset();

    setTimeout(() => {
        bookingMessage.classList.remove("success");
    }, 6000);

        } else {
            throw new Error("Greška pri slanju.");
        }

    } catch (error) {
        bookingMessage.textContent =
            "Došlo je do greške. Pokušaj ponovo.";

        bookingMessage.classList.add("error");
    }

    submitButton.disabled = false;
    submitButton.textContent = "Pošalji zahtjev";
    bookingForm.dataset.sending = "false";
});

