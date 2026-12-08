
// Select all elements
const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;

// Get visible gallery images
function getVisibleImages() {
    return [...galleryItems].filter(item => !item.classList.contains("hide"));
}

// Category Filtering
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        galleryItems.forEach(item => {

            if (category === "all" ||
                item.dataset.category === category) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });

    });

});

// Open Lightbox
galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        const visibleImages = getVisibleImages();

        currentIndex = visibleImages.indexOf(item);

        showImage();

        lightbox.classList.add("show");

    });

});

// Show Current Image
function showImage() {

    const visibleImages = getVisibleImages();

    if (visibleImages.length === 0) return;

    currentIndex =
        (currentIndex + visibleImages.length) % visibleImages.length;

    const img = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

}

// Next Image
nextBtn.addEventListener("click", () => {

    currentIndex++;

    showImage();

});

// Previous Image
prevBtn.addEventListener("click", () => {

    currentIndex--;

    showImage();

});

// Close Lightbox
closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("show");

});

// Close when clicking outside image
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});

// Keyboard Navigation
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        currentIndex++;
        showImage();
    }

    if (event.key === "ArrowLeft") {
        currentIndex--;
        showImage();
    }

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

});
