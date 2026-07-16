document.addEventListener('DOMContentLoaded', () => {
    const prices = document.querySelectorAll('[data-price-dop]');

    prices.forEach((price) => {
        const amount = Number(price.dataset.priceDop);
        if (Number.isFinite(amount)) {
            price.textContent = new Intl.NumberFormat('es-DO', {
                style: 'currency',
                currency: 'DOP',
                maximumFractionDigits: 0
            }).format(amount);
        }
    });
});
