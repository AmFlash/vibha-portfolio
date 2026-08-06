const filters = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filters.forEach((btn) => {
    btn.addEventListener('click', () => {
        filters.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        cards.forEach((card) => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.classList.toggle('hidden', !match);
        });
    });
});
