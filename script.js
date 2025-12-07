// Image Gallery
function changeImage(element) {
    const mainImage = document.getElementById('main-image');
    mainImage.src = element.src;

    document.querySelectorAll('.thumb').forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

// Accordion Logic
function toggleAccordion(button) {
    const content = button.nextElementSibling;
    const span = button.querySelector('span');

    // Toggle current
    if (content.style.display === "block") {
        content.style.display = "none";
        span.textContent = "▶";
    } else {
        // Close others (optional, but cleaner)
        document.querySelectorAll('.accordion-item-simple .content').forEach(c => c.style.display = 'none');
        document.querySelectorAll('.accordion-item-simple button span').forEach(s => s.textContent = '▶');

        content.style.display = "block";
        span.textContent = "▼";
    }
}

// Size Selection
const sizeBtns = document.querySelectorAll('.size-btn:not(.crossed)');
sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        document.getElementById('selected-size').textContent = btn.textContent;
    });
});

// Recommendations Carousel Scrolling
function scrollRecs(direction) {
    const container = document.getElementById('rec-grid');
    const scrollAmount = 240; // width of card + gap
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

console.log('DMD Clothing Final Script Loaded');
