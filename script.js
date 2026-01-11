document.addEventListener('DOMContentLoaded', () => {

    // Smooth Scroll for Nav Links (Optional on modern browsers but good for control)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Determine offset (Header height)
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // ScrollSpy: Highlight Active Nav Link
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // -100 to offset highlighting a bit earlier
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Language Toggle
    document.getElementById('lang-toggle').addEventListener('click', function () {
        const currentLang = document.documentElement.lang;
        const newLang = currentLang === 'ja' ? 'en' : 'ja';

        document.documentElement.lang = newLang;
        this.textContent = newLang === 'ja' ? 'English' : '日本語';

        document.querySelectorAll('[data-lang-ja]').forEach(el => {
            el.innerHTML = newLang === 'ja' ? el.getAttribute('data-lang-ja') : el.getAttribute('data-lang-en');
        });
    });

    // Modal logic removed
});

// Menu Filter
function filterMenu(type) {
    // Buttons
    document.querySelectorAll('.sub-tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Items
    if (type === 'lunch') {
        document.querySelectorAll('.lunch-item').forEach(el => el.style.display = 'block');
        document.querySelectorAll('.dinner-item').forEach(el => el.style.display = 'none');
    } else {
        document.querySelectorAll('.lunch-item').forEach(el => el.style.display = 'none');
        document.querySelectorAll('.dinner-item').forEach(el => el.style.display = 'block');
    }
}
