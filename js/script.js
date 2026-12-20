// project popups
const modalButtons = document.querySelectorAll('[data-modal]');
const modals = document.querySelectorAll('.modal');
let lastFocused = null;

function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return console.log('no modal found for', id);
    lastFocused = document.activeElement;
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
    m.querySelector('.modal-close').focus();
}

function closeModals() {
    modals.forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
}

modalButtons.forEach(btn => {
    btn.addEventListener('click', () => openModal(btn.dataset.modal));
});

// close with the X, or by clicking the dark area outside the box
modals.forEach(m => {
    m.addEventListener('click', e => {
        if (e.target === m || e.target.classList.contains('modal-close')) closeModals();
    });
});

// esc closes, tab stays inside the open popup
document.addEventListener('keydown', e => {
    const open = document.querySelector('.modal.open');
    if (!open) return;

    if (e.key === 'Escape') return closeModals();

    if (e.key === 'Tab') {
        const items = open.querySelectorAll('a[href], button');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }
});

// navbar goes dark once we reach the skills section
const navEl = document.getElementById('navbar');
const skillsEl = document.getElementById('skills');

const checkNav = () => {
    const trigger = skillsEl.offsetTop - 80;
    navEl.classList.toggle('nav-dark', window.scrollY > trigger);
};
window.addEventListener('scroll', checkNav, { passive: true });
window.addEventListener('resize', checkNav);
checkNav();

// fade things in as they scroll into view
const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
        if (en.isIntersecting) en.target.classList.add('in');
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// skills light up one after another, like stars
document.querySelectorAll('.skill-badge').forEach((b, i) => {
    b.style.transitionDelay = (i % 12) * 90 + 'ms';
});