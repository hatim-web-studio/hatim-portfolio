
console.log("Welcome to Hatim Web Studio!");

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const languageButton = document.getElementById("language-toggle");

let currentLanguage = "en";

function changeLanguage() {
    currentLanguage = currentLanguage === "en" ? "fr" : "en";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-en]").forEach(element => {
        element.textContent = element.dataset[currentLanguage];
    });

    languageButton.textContent =
        currentLanguage === "en" ? "FR" : "EN";
}

languageButton.addEventListener("click", changeLanguage);
