const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();

    document.querySelectorAll('section').forEach(section => {
        let foundInSection = false;
        const productCards = section.querySelectorAll('.product-card');

        productCards.forEach(card => {
            const titleElement = card.querySelector('.title');
            
            if (!titleElement) {
                card.style.display = 'none';
                return;
            }
            
            const title = titleElement.textContent.toLowerCase();
            const isVisible = title.includes(query);
            
            card.style.display = isVisible ? 'block' : 'none';
            
            if (isVisible) foundInSection = true;
        });

        // Скрываем всю секцию, если в ней нет видимых товаров
        section.style.display = foundInSection ? 'block' : 'none';
    });
});