
/*--EDUCATION CARD INTERACTION--*/

var cards = document.querySelectorAll(".stage");

var buttons = document.querySelectorAll(".stage-button");

var closeButtons = document.querySelectorAll(".close-card");


/* OPEN CARD */

function openCard(card) {

    for (var i = 0; i < cards.length; i++) {
        cards[i].classList.remove("open");
    }

    card.classList.add("open");
}


/* CLICK TO OPEN */

for (var i = 0; i < buttons.length; i++) {

    buttons[i].addEventListener("click", function() {

        var card = this.parentElement;

        if (card.classList.contains("open")) {
            card.classList.remove("open");
        }

        else {
            openCard(card);
        }

    });

}


/* CLICK TO CLOSE */

for (var i = 0; i < closeButtons.length; i++) {

    closeButtons[i].addEventListener("click", function() {

        var card = this.parentElement.parentElement;

        card.classList.remove("open");

    });

}
