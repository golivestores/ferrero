document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    if (window.innerWidth <= 767) {
      const mobileVideo = document.querySelector(".paragraph-carousel-item--media-mobile video");
      if (mobileVideo) {
        mobileVideo.play().catch(err => console.warn("Autoplay fallito (mobile):", err));
      }
    } 
    console.log('timeout')
  }, 2000);
});