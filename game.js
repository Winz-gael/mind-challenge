
"use strict";

/* =====================================
   MIND CHALLENGE
   Main Game JavaScript
   ===================================== */

// 1. PLAYER DATA

const defaultPlayer = {
    level: 1,
    score: 0,
    streak: 0
};

let player = { ...defaultPlayer };


// 2. GET PAGE ELEMENTS

const playButton = document.getElementById("playButton");
const dailyButton = document.getElementById("dailyButton");
const menuButton = document.getElementById("menuButton");

const playerLevel = document.getElementById("playerLevel");
const playerScore = document.getElementById("playerScore");
const playerStreak = document.getElementById("playerStreak");

const categoryCards = document.querySelectorAll(".category-card");


// 3. SAVE PLAYER DATA

function savePlayerData() {
    try {
        localStorage.setItem(
            "mindChallengePlayer",
            JSON.stringify(player)
        );
    } catch (error) {
        console.warn("Player progress could not be saved.", error);
    }
}


// 4. LOAD PLAYER DATA

function loadPlayerData() {
    try {
        const savedData = localStorage.getItem("mindChallengePlayer");

        if (savedData) {
            const parsedData = JSON.parse(savedData);

            if (
                parsedData &&
                Number.isInteger(parsedData.level) &&
                parsedData.level >= 1 &&
                Number.isInteger(parsedData.score) &&
                parsedData.score >= 0 &&
                Number.isInteger(parsedData.streak) &&
                parsedData.streak >= 0
            ) {
                player = {
                    level: parsedData.level,
                    score: parsedData.score,
                    streak: parsedData.streak
                };
            }
        }
    } catch (error) {
        console.warn("Saved player data could not be loaded.", error);
        player = { ...defaultPlayer };
    }
}


// 5. UPDATE PLAYER STATISTICS

function updatePlayerStats() {
    playerLevel.textContent = player.level;
    playerScore.textContent = player.score;
    playerStreak.textContent = player.streak;
}


// 6. SCROLL TO GAME CATEGORIES

function startGame() {
    const categoriesSection = document.getElementById("categories");

    if (categoriesSection) {
        categoriesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// 7. SELECT A GAME CATEGORY

function selectCategory(category) {
    const categoryNames = {
        logic: "Logic Master",
        memory: "Memory Test",
        difference: "Spot the Difference",
        math: "Math Attack",
        word: "Word Genius"
    };

    const selectedName = categoryNames[category];

    if (!selectedName) {
        return;
    }

    alert(
        selectedName +
        " selected!\n\nYour puzzle challenge will be available in our next gameplay update."
    );
}


// 8. DAILY CHALLENGE

function openDailyChallenge() {
    alert(
        "DAILY BRAIN CHALLENGE\n\n" +
        "Get ready for a fresh brain puzzle every day!\n\n" +
        "Daily puzzles are coming soon."
    );
}


// 9. MOBILE MENU

function toggleMenu() {
    const categoriesSection = document.getElementById("categories");

    if (categoriesSection) {
        categoriesSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// 10. CONNECT BUTTON EVENTS

if (playButton) {
    playButton.addEventListener("click", startGame);
}

if (dailyButton) {
    dailyButton.addEventListener("click", openDailyChallenge);
}

if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);
}

categoryCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const selectedCategory = card.dataset.category;

        selectCategory(selectedCategory);
    });
});


// 11. START THE GAME

loadPlayerData();
updatePlayerStats();
savePlayerData();

console.log("MIND CHALLENGE loaded successfully!");
