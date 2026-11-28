// project popups
const modalButtons = document.querySelectorAll('[data-modal]');
const modals = document.querySelectorAll('.modal');

function openModal(id) {
    const m = document.getElementById(id);
    if (!m) return console.log('no modal found for', id);
    m.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModals() {
    modals.forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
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

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModals();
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