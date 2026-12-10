const search = document.getElementById("help-search");
const questions = document.querySelectorAll(".faq-item");
const noResults = document.getElementById("no-results");

search.addEventListener("input", () => {
    const keyword = search.value.toLowerCase().trim();
    let count = 0;

    questions.forEach((question) => {
        const match = question.textContent.toLowerCase().includes(keyword);

        question.hidden = !match;

        if (match) {
            count++;
        }
    });

    noResults.hidden = count > 0;
});