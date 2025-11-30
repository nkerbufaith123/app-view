// ----------- PHONE 1 NAVIGATION -----------
document.querySelectorAll(".nav-to-details1").forEach(card => {
    card.addEventListener("click", () => {
        document.getElementById("home1").classList.remove("active");
        document.getElementById("details1").classList.add("active");
    });
});

document.querySelector('[data-back="home1"]').addEventListener("click", () => {
    document.getElementById("details1").classList.remove("active");
    document.getElementById("home1").classList.add("active");
});

// ----------- PHONE 2 NAVIGATION -----------
document.querySelectorAll(".nav-to-details2").forEach(card => {
    card.addEventListener("click", () => {
        document.getElementById("home2").classList.remove("active");
        document.getElementById("details2").classList.add("active");
    });
});

document.querySelector('[data-back="home2"]').addEventListener("click", () => {
    document.getElementById("details2").classList.remove("active");
    document.getElementById("home2").classList.add("active");
});
