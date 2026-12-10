// MOBILE MENU

function toggleMenu() {
    document.getElementById("nav").classList.toggle("open");
}


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll("#nav a").forEach(function(link) {

    link.addEventListener("click", function() {

        document.getElementById("nav").classList.remove("open");

    });

});


// PROJECT MODAL

function openProject(title, description, tech) {

    document.getElementById("modalTitle").textContent = title;

    document.getElementById("modalDescription").textContent =
        description;

    document.getElementById("modalTech").textContent =
        tech;

    document
        .getElementById("projectModal")
        .classList.add("active");
}


function closeProject() {

    document
        .getElementById("projectModal")
        .classList.remove("active");

}


// CLOSE MODAL BY CLICKING OUTSIDE

document
    .getElementById("projectModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            closeProject();
        }

    });


// ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeProject();
    }

});


// MOUSE GLOW

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", function(event) {

    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";

});