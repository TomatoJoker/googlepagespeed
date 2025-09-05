const dropdown = (btnEl, parent, element) => {
    const btn = document.querySelectorAll(btnEl);

    btn.forEach(el => {
        el.addEventListener('click', () => {
            const modal = el.closest(parent).querySelector(element);
            const isMenuOpen = el.getAttribute('aria-expanded') === 'true' || false;
            const body = document.querySelector('body');
            const bodyStyle = body.style.getPropertyValue('overflow');

            if (el.getAttribute('aria-expanded')) {
                el.setAttribute('aria-expanded', !isMenuOpen);
            }

            if (el.getAttribute('aria-controls') === 'dataNav') {
                if (!bodyStyle) {
                    body.style.setProperty('overflow', 'hidden');
                } else {
                    body.style.removeProperty('overflow');
                }
            }

            el.classList.toggle('is-active');
            modal.classList.toggle('is-open');
        });
    })
}