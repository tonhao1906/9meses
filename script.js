function scrollToPhotos() {
    const photosSection = document.getElementById('fotos');
    if (photosSection) {
        photosSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function handleScrollAnimation() {
    const elements = document.querySelectorAll('.photo-card, .video-card, .verse-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = `fadeIn 0.6s ease-out forwards`;
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    handleScrollAnimation();
});