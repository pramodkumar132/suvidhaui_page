
// Get the button and additional images div
const viewImagesButton = document.getElementById('viewImagesButton');
const additionalImages = document.getElementById('additionalImages');

// Add a click event listener to the button
viewImagesButton.addEventListener('click', function() {
    // Toggle the visibility of the additional images div
    if (additionalImages.style.display === 'none') {
        additionalImages.style.display = 'block';
    } else {
        additionalImages.style.display = 'none';
    }
});

//  Initialize Swiper
    var swiper = new Swiper(".mySwiper", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
