document.addEventListener('DOMContentLoaded', () => {
    if (window.AOS) {
        window.AOS.init({ once: true, duration: 500 });
    }

    const showcaseImage = document.getElementById('proShowcaseImg');
    const showcaseButtons = document.querySelectorAll('[data-showcase-image]');

    if (!showcaseImage || showcaseButtons.length === 0) {
        return;
    }

    showcaseButtons.forEach((button) => {
        button.addEventListener('click', () => {
            showcaseButtons.forEach((item) => item.classList.remove('active'));
            button.classList.add('active');

            showcaseImage.classList.add('is-changing');
            window.setTimeout(() => {
                showcaseImage.src = button.dataset.showcaseImage;
                showcaseImage.alt = button.dataset.showcaseAlt;
                showcaseImage.classList.remove('is-changing');
            }, 150);
        });
    });
});
