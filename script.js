// Function to hide the consent banner when "I Agree" is clicked
function hideConsent() {
    const banner = document.getElementById('consentBanner');
    banner.style.display = 'none';
}

// Logic for Back to Top Button visibility
const backToTopBtn = document.getElementById('backToTop');

window.onscroll = function() {
    // Show button if user scrolls down 300px
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
};
