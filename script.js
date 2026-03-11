document.addEventListener("DOMContentLoaded", function () {

    const card = document.getElementById("card");
    const img = card.querySelector(".img");

    img.addEventListener("click", function (e) {
        e.stopPropagation();
        card.classList.toggle("active");
    });

    document.addEventListener("click", function (e) {
        if (!card.contains(e.target)) {
            card.classList.remove("active");
        }
    });

});