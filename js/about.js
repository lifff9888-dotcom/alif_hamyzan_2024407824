
/*--CHANGE PHOTO--*/

var photos = [
    "image/alifsijil.jpeg",
    "image/alifformal.jpeg",
    "image/alifclose.jpeg"
];

var current = 0;
var portrait = document.getElementById("potrait");
portrait.style.animation = "photo-slide-in 2.3s ease-out both";

/*--PORTRAIT 3D EFFECT--*/

portrait.onmousemove = function (event) {
    var position = portrait.getBoundingClientRect();

    var x = event.clientX - position.left;
    var y = event.clientY - position.top;

    var centerX = position.width / 2;
    var centerY = position.height / 2;

    var rotateY = (x - centerX) / 20;
    var rotateX = (centerY - y) / 20;

    portrait.style.transform =
        "perspective(900px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(0.98)";
};

portrait.onmouseleave = function () {
    portrait.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
};
var changing = false;


function showPhoto(index) {

    /* Prevent repeated clicks during animation */
    if (changing == true) {
        return;
    }

    changing = true;

    /* Select the next photograph */
    current = (index + photos.length) % photos.length;

    portrait.style.animation = "photo-lift-out 0.35s ease-in forwards";

    setTimeout(function () {

        portrait.src = photos[current];

        portrait.style.animation = "photo-drop-in 0.45s ease-out forwards";

        setTimeout(function () {

            portrait.style.animation = "";

            changing = false;

        }, 450);

    }, 350);

}


document.getElementById("photo-prev").onclick = function () {
    showPhoto(current - 1);
};


/* NEXT PHOTO */

document.getElementById("photo-next").onclick = function () {
    showPhoto(current + 1);
};


/*--SCROLL REVEAL HEADINGS--*/

var headings = document.querySelectorAll(
    ".part .label, .part h1, .part h2"
);

var headingObserver = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show-heading");
        } else {
            entry.target.classList.remove("show-heading");
        }

    });

}, {
    threshold: 0,
    rootMargin: "-15% 0px -15% 0px"
});

headings.forEach(function(heading) {
    headingObserver.observe(heading);
});


/* ===== GAMES: launcher ===== */

function showGame(name) {
    /* stop both trailers, so a hidden one never keeps playing */
    document.getElementById("mc-video").pause();
    document.getElementById("re4-video").pause();

    /* hide both games, then show the chosen one */
    document.getElementById("game-mc").style.display = "none";
    document.getElementById("game-re4").style.display = "none";
    document.getElementById("game-" + name).style.display = "block";

    /* move the highlight in the menu */
    document.getElementById("pick-mc").className = "";
    document.getElementById("pick-re4").className = "";
    document.getElementById("pick-" + name).className = "active";
}

/* ===== GAMES: click a screenshot to replace the trailer ===== */

function showShot(game, file) {
    document.getElementById(game + "-video").pause();
    document.getElementById(game + "-video").style.display = "none";

    document.getElementById(game + "-shot").src = file;
    document.getElementById(game + "-shot").style.display = "block";
}

function showVideo(game) {
    document.getElementById(game + "-shot").style.display = "none";
    document.getElementById(game + "-video").style.display = "block";
}