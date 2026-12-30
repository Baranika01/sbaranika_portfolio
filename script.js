
// Welcome Message

window.addEventListener("load", function () {
    console.log("Welcome to Baranika's Portfolio!");
});

// Smooth Scrolling

document.querySelectorAll('nav a').forEach(function (link) {

    link.addEventListener('click', function (event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});

// Skill Box Animation

const skillBoxes = document.querySelectorAll(".skill-box");

skillBoxes.forEach(function (box) {

    box.addEventListener("click", function () {

        box.style.backgroundColor = "#334155";

        setTimeout(function () {
            box.style.backgroundColor = "#1e293b";
        }, 500);

    });

});
