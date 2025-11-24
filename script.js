// Smooth Scroll Animation + Scroll Reveal
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let revealTop = reveals[i].getBoundingClientRect().top;
        let revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// Fake Review Data
const reviews = [
    { name: "Joy", comment: "Amazing experience! Best event ever." },
    { name: "Daniel", comment: "Loved the VIP treatment!" },
    { name: "Sarah", comment: "Everything was well organized!" }
];

let reviewList = document.getElementById("review-list");
reviews.forEach(r => {
    reviewList.innerHTML += `
        <div class="ticket-card">
            <h3>${r.name}</h3>
            <p>${r.comment}</p>
        </div>
    `;
});

// Ticket Prices
const pricing = {
    Regular: "$20",
    VIP: "$50",
    VVIP: "$120"
};

let priceBox = document.getElementById("price-box");
for (let key in pricing) {
    priceBox.innerHTML += `
        <div class="ticket-card">
            <h3>${key}</h3>
            <p>${pricing[key]}</p>
        </div>
    `;
}

// Buy Ticket Buttons
document.querySelectorAll(".buy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("You selected: " + btn.dataset.ticket);
    });
});

/* ======================
   LIGHTBOX SCRIPT
====================== */
const galleryImages = document.querySelectorAll('.gal-img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-lightbox');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// REVEAL ANIMATION FOR TICKETS (same as gallery/reviews)
const revealsTickets = document.querySelectorAll(".tickets-section .reveal");

function revealTicketsOnScroll() {
    for (let i = 0; i < revealsTickets.length; i++) {
        let windowHeight = window.innerHeight;
        let revealTop = revealsTickets[i].getBoundingClientRect().top;
        let revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            revealsTickets[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", revealTicketsOnScroll);
revealTicketsOnScroll();
