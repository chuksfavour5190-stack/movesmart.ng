const states = [
    "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi",
    "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
    "Ebonyi", "Edo", "Ekiti", "Enugu", "Abuja", "Gombe",
    "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
    "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun",
    "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
    "Taraba", "Yobe", "Zamfara"
];

document.querySelectorAll(".state-select").forEach(select => {
    states.forEach(state => {
        select.add(new Option(state, state));
    });
});

const menu = document.getElementById("menu-toggle");
const navMenu = document.getElementById("mobile-menu");

menu.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");
    menu.setAttribute("aria-expanded", isOpen);
});