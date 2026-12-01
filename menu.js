const menuButton = document.querySelector(".menu-button");
const menuContainer = document.querySelector(".menu-container");

if (menuButton && menuContainer) {

    menuButton.addEventListener("click", () => {
        menuContainer.classList.toggle("open");
    });

    document.addEventListener("click", (event) => {
        if (!menuContainer.contains(event.target)) {
            menuContainer.classList.remove("open");
        }
    });

    const menuLinks = menuContainer.querySelectorAll("a");

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuContainer.classList.remove("open");
        });
    });

}