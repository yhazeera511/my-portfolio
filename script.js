// ==========================================
// PROJECT DETAILS
// ==========================================

function showProject(title, description, technology) {

    const modal = document.getElementById("projectModal");

    document.getElementById("modalTitle").textContent = title;

    document.getElementById("modalDescription").textContent =
        description;

    document.getElementById("modalTech").textContent =
        technology;

    modal.style.display = "flex";

    document.body.style.overflow = "hidden";
}


// ==========================================
// CLOSE PROJECT MODAL
// ==========================================

function closeProject() {

    document.getElementById("projectModal").style.display = "none";

    document.body.style.overflow = "auto";
}


// ==========================================
// OPEN CERTIFICATE
// ==========================================

function openCertificate(imagePath) {

    const viewer =
        document.getElementById("certificateViewer");

    const image =
        document.getElementById("certificateImage");

    image.src = imagePath;

    viewer.style.display = "flex";

    document.body.style.overflow = "hidden";
}


// ==========================================
// CLOSE CERTIFICATE
// ==========================================

function closeCertificate() {

    document.getElementById("certificateViewer").style.display = "none";

    document.body.style.overflow = "auto";
}


// ==========================================
// CLICK OUTSIDE PROJECT MODAL
// ==========================================

window.addEventListener("click", function(event) {

    const modal =
        document.getElementById("projectModal");

    if (event.target === modal) {

        closeProject();

    }

});


// ==========================================
// ESC KEY
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeProject();

        closeCertificate();

    }

});


// ==========================================
// NAVBAR ACTIVE LINK
// ==========================================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll("nav a");

window.addEventListener("scroll", function() {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {

            link.classList.add("active");

        }

    });

});


// ==========================================
// CARD MOUSE EFFECT
// ==========================================

const cards =
    document.querySelectorAll(
        ".skill-card, .project-card, .certificate-card"
    );

cards.forEach(card => {

    card.addEventListener("mousemove", function(event) {

        const rect = card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const rotateX =
            (y - centerY) / 25;

        const rotateY =
            (centerX - x) / 25;

        card.style.transform =
            `perspective(700px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", function() {

        card.style.transform = "";

    });

});