
document.addEventListener("DOMContentLoaded", function () {

    // Get saved CURIOVERSE data
    const discoveries =
        Number(localStorage.getItem("curioDiscoveries")) || 0;

    const quizzes =
        Number(localStorage.getItem("curioQuizCount")) || 0;

    const favorites =
        JSON.parse(localStorage.getItem("curioFavorites")) || [];

    // Display dashboard statistics
    document.getElementById("dashDiscoveries").textContent =
        discoveries;

    document.getElementById("dashQuizzes").textContent =
        quizzes;

    document.getElementById("dashFavorites").textContent =
        favorites.length;


    // Learning progress (goal: 20 discoveries)
    const goal = 20;

    const percentage = Math.min(
        (discoveries / goal) * 100,
        100
    );

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        discoveries + " discoveries completed (" +
        Math.round(percentage) + "%)";


    // Achievements
    const achievementText =
        document.getElementById("achievementText");

    let achievements = [];

    if (discoveries >= 1) {
        achievements.push("🌟 First Discovery");
    }

    if (discoveries >= 5) {
        achievements.push("🔍 Curious Explorer");
    }

    if (discoveries >= 20) {
        achievements.push("🏆 Knowledge Master");
    }

    if (quizzes >= 1) {
        achievements.push("🧠 Quiz Starter");
    }

    if (quizzes >= 5) {
        achievements.push("🎯 Quiz Champion");
    }

    achievementText.textContent =
        achievements.length > 0
            ? achievements.join(" | ")
            : "Start exploring to unlock your achievements!";


    // Daily learning streak
    const today = new Date().toDateString();

    const yesterday = new Date(
        Date.now() - 86400000
    ).toDateString();

    let lastVisit = localStorage.getItem("curioLastVisit");

    let streak =
        Number(localStorage.getItem("curioStreak")) || 0;

    if (lastVisit !== today) {

        if (lastVisit === yesterday) {
            streak++;
        } else {
            streak = 1;
        }

        localStorage.setItem("curioStreak", streak);
        localStorage.setItem("curioLastVisit", today);
    }

    document.getElementById("dashStreak").textContent =
        streak + " Days";

});
