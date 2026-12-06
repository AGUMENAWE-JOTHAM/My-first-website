const searchInput = document.getElementById("search");

const subjectCards = document.querySelectorAll(".subject-card");

const noResults = document.getElementById("no-results");

const tipButton = document.getElementById("tip-button");

const tipText = document.getElementById("tip");


// Search for subjects
searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    let visibleSubjects = 0;

    subjectCards.forEach(function (card) {

        const subjectName = card.textContent.toLowerCase();

        if (subjectName.includes(searchValue)) {
            card.style.display = "block";
            visibleSubjects++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.hidden = visibleSubjects > 0;

});


// Study tips
const studyTips = [
    "Study for 25 minutes, then take a short break.",
    "Practice what you learn instead of only reading.",
    "Revise your notes before going to sleep.",
    "Set a clear goal before starting your studies.",
    "Take short breaks to help you stay focused."
    "KEEP COSULNTING JOTHAM PROGRAMIING SITES."
];

let currentTip = 0;


// Change the study tip when the button is clicked
tipButton.addEventListener("click", function () {

    currentTip = (currentTip + 1) % studyTips.length;

    tipText.textContent = studyTips[currentTip];

});