// ============================================
// LOCA-TUDO CAMPINAS - LANDING PAGE SCRIPTS
// ============================================

// Initialize Lucide icons when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    lucide.createIcons();
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const btn = document.getElementById('mobileMenuBtn');
    mobileMenu.classList.toggle('open');
    btn.classList.toggle('open');
}

// Smooth Scroll
function smoothScroll(event, target) {
    event.preventDefault();
    const element = document.querySelector(target);
    if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Scroll to Top
function scrollToTop(event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show More Equipment
function showMoreEquipment() {
    const additionalCards = document.querySelectorAll('[data-additional]');
    const showMoreBtn = document.getElementById('showMoreBtn');
    const contactBtn = document.getElementById('contactBtn');

    additionalCards.forEach(card => {
        card.classList.remove('hidden');
    });

    showMoreBtn.classList.add('hidden');
    contactBtn.classList.remove('hidden');

    // Re-initialize icons for new content
    lucide.createIcons();
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuBtn = document.getElementById('mobileMenuBtn');

    if (!mobileMenu.contains(event.target) && !menuBtn.contains(event.target) && mobileMenu.classList.contains('open')) {
        toggleMobileMenu();
    }
});
