document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".tarjeta");

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
    });

    setTimeout(() => {
        cards.forEach(card => {
            card.style.transition = "0.8s";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        });
    }, 200);
});
