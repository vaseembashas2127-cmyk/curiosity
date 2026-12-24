
/* =====================================
   CURIOVERSE - THE WORLD OF CURIOSITY
   Main JavaScript File
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. DARK MODE / LIGHT MODE
    // =====================================

    const themeToggle = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("curioverseTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("light-theme");

            const currentTheme =
                document.body.classList.contains("light-theme")
                    ? "light"
                    : "dark";

            localStorage.setItem("curioverseTheme", currentTheme);

            themeToggle.textContent =
                currentTheme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode";
        });

        themeToggle.textContent =
            document.body.classList.contains("light-theme")
                ? "🌙 Dark Mode"
                : "☀️ Light Mode";
    }


    // =====================================
    // 2. VISITOR COUNTER
    // =====================================

    let visitors = Number(localStorage.getItem("curioVisitors")) || 0;

    // Count this browser visit
    if (!sessionStorage.getItem("curioVisited")) {
        visitors++;
        localStorage.setItem("curioVisitors", visitors);
        sessionStorage.setItem("curioVisited", "yes");
    }

    const visitorCount = document.getElementById("visitorCount");

    if (visitorCount) {
        visitorCount.textContent =
            localStorage.getItem("curioVisitors") || visitors;
    }


    // =====================================
    // 3. DAILY DISCOVERY FACTS
    // =====================================

    const facts = [
        "The Sun is a star at the centre of our solar system.",
        "Octopuses have three hearts.",
        "Honey can remain edible for a very long time when stored properly.",
        "Light travels faster than sound.",
        "The human brain contains billions of nerve cells.",
        "Saturn has a beautiful system of rings.",
        "Some plants can respond to changes in their environment.",
        "Water covers most of Earth's surface.",
        "A day on Venus is longer than its year.",
        "Butterflies taste using sensors on their feet."
    ];

    const factButton = document.getElementById("factButton");

    const factDisplay =
        document.getElementById("dailyFact") ||
        document.querySelector(".daily-fact-text");

    const discoveryCount =
        document.getElementById("discoveryCount");

    let discoveries =
        Number(localStorage.getItem("curioDiscoveries")) || 0;

    if (discoveryCount) {
        discoveryCount.textContent = discoveries;
    }

    if (factButton) {
        factButton.addEventListener("click", function () {

            const randomIndex =
                Math.floor(Math.random() * facts.length);

            if (factDisplay) {
                factDisplay.textContent = facts[randomIndex];
            }

            discoveries++;

            localStorage.setItem("curioDiscoveries", discoveries);

            if (discoveryCount) {
                discoveryCount.textContent = discoveries;
            }
        });
    }


    // =====================================
    // 4. SEARCH CATEGORIES
    // =====================================

    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");
    const searchMessage = document.getElementById("searchMessage");

    function searchCategories() {

        if (!searchInput) return;

        const searchValue =
            searchInput.value.trim().toLowerCase();

        const cards = document.querySelectorAll(
            ".category-card, .category, .card"
        );

        let found = 0;

        cards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();

            const matches =
                searchValue === "" || cardText.includes(searchValue);

            card.style.display = matches ? "" : "none";

            if (matches && searchValue !== "") {
                found++;
            }
        });

        if (searchMessage) {

            if (searchValue === "") {
                searchMessage.textContent = "";
            } else if (found > 0) {
                searchMessage.textContent =
                    found + " matching result(s) found!";
            } else {
                searchMessage.textContent =
                    "No matching category found. Try another search.";
            }
        }
    }

    if (searchButton) {
        searchButton.addEventListener("click", searchCategories);
    }

    if (searchInput) {
        searchInput.addEventListener("input", searchCategories);
    }


    // =====================================
    // 5. FAVORITES SYSTEM
    // =====================================

    const favoritesList =
        document.getElementById("favoritesList");

    let favorites =
        JSON.parse(localStorage.getItem("curioFavorites")) || [];

    function saveFavorites() {
        localStorage.setItem(
            "curioFavorites",
            JSON.stringify(favorites)
        );
    }

    function displayFavorites() {

        if (!favoritesList) return;

        favoritesList.innerHTML = "";

        if (favorites.length === 0) {
            favoritesList.textContent =
                "No favorites saved yet. Explore and add your discoveries!";
            return;
        }

        favorites.forEach(function (item, index) {

            const favoriteItem = document.createElement("div");
            favoriteItem.className = "favorite-item";

            const name = document.createElement("span");
            name.textContent = item;

            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {

                favorites.splice(index, 1);

                saveFavorites();
                displayFavorites();
            });

            favoriteItem.appendChild(name);
            favoriteItem.appendChild(removeButton);

            favoritesList.appendChild(favoriteItem);
        });
    }

    // Add favorite buttons to category cards
    const categoryCards = document.querySelectorAll(
        ".category-card, .category"
    );

    categoryCards.forEach(function (card) {

        const titleElement = card.querySelector("h2, h3, h4");

        if (!titleElement) return;

        const categoryName = titleElement.textContent.trim();

        const favoriteButton = document.createElement("button");

        favoriteButton.className = "favorite-button";
        favoriteButton.textContent =
            favorites.includes(categoryName)
                ? "❤️ Saved"
                : "♡ Add to Favorites";

        favoriteButton.addEventListener("click", function () {

            if (favorites.includes(categoryName)) {

                favorites = favorites.filter(function (item) {
                    return item !== categoryName;
                });

            } else {

                favorites.push(categoryName);
            }

            saveFavorites();
            displayFavorites();

            favoriteButton.textContent =
                favorites.includes(categoryName)
                    ? "❤️ Saved"
                    : "♡ Add to Favorites";
        });

        card.appendChild(favoriteButton);
    });

    displayFavorites();


    // =====================================
    // 6. INTERACTIVE QUIZ
    // =====================================

    const startQuiz = document.getElementById("startQuiz");

    const quizContainer =
        document.getElementById("quizContainer") ||
        document.getElementById("quiz");

    const quizCount = document.getElementById("quizCount");

    let completedQuizzes =
        Number(localStorage.getItem("curioQuizCount")) || 0;

    if (quizCount) {
        quizCount.textContent = completedQuizzes;
    }

    const questions = [
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Earth", "Mars", "Jupiter", "Venus"],
            answer: "Mars"
        },
        {
            question: "What is the largest ocean on Earth?",
            options: ["Indian", "Atlantic", "Pacific", "Arctic"],
            answer: "Pacific"
        },
        {
            question: "Which gas do plants absorb?",
            options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
            answer: "Carbon Dioxide"
        },
        {
            question: "How many legs does a spider have?",
            options: ["Six", "Eight", "Ten", "Four"],
            answer: "Eight"
        },
        {
            question: "Which is the closest star to Earth?",
            options: ["Sirius", "Sun", "Polaris", "Vega"],
            answer: "Sun"
        }
    ];

    let currentQuestion = 0;
    let score = 0;

    function showQuestion() {

        if (!quizContainer) return;

        quizContainer.innerHTML = "";

        const questionData = questions[currentQuestion];

        const heading = document.createElement("h3");
        heading.textContent =
            "Question " + (currentQuestion + 1) +
            " of " + questions.length;

        const questionText = document.createElement("p");
        questionText.textContent = questionData.question;

        quizContainer.appendChild(heading);
        quizContainer.appendChild(questionText);

        questionData.options.forEach(function (option) {

            const optionButton = document.createElement("button");

            optionButton.textContent = option;
            optionButton.className = "quiz-option";

            optionButton.addEventListener("click", function () {

                if (option === questionData.answer) {
                    score++;
                }

                currentQuestion++;

                if (currentQuestion < questions.length) {
                    showQuestion();
                } else {
                    showQuizResult();
                }
            });

            quizContainer.appendChild(optionButton);
        });
    }

    function showQuizResult() {

        quizContainer.innerHTML = "";

        const resultHeading = document.createElement("h2");
        resultHeading.textContent = "Quiz Completed! 🎉";

        const resultText = document.createElement("p");
        resultText.textContent =
            "Your Score: " + score + " / " + questions.length;

        const restartButton = document.createElement("button");
        restartButton.textContent = "Try Again";

        restartButton.addEventListener("click", function () {
            startQuizGame();
        });

        quizContainer.appendChild(resultHeading);
        quizContainer.appendChild(resultText);
        quizContainer.appendChild(restartButton);

        completedQuizzes++;

        localStorage.setItem("curioQuizCount", completedQuizzes);

        if (quizCount) {
            quizCount.textContent = completedQuizzes;
        }
    }

    function startQuizGame() {
        currentQuestion = 0;
        score = 0;
        showQuestion();
    }

    if (startQuiz) {
        startQuiz.addEventListener("click", startQuizGame);
    }


    // =====================================
    // 7. SMOOTH NAVIGATION
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // =====================================
    // 8. WELCOME MESSAGE
    // =====================================

    console.log(
        "Welcome to CURIOVERSE - The World of Curiosity!"
    );

});
