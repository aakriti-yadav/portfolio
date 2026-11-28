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