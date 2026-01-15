document.addEventListener('DOMContentLoaded', () => {
    const bookshelf = document.getElementById('books-grid');

    if (bookshelf && typeof booksData !== 'undefined') {
        renderBookshelf(booksData);
    }
});

function renderBookshelf(books) {
    const bookshelf = document.getElementById('books-grid');
    bookshelf.innerHTML = '';

    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.onclick = () => window.location.href = `reader.html?book=${book.id}`;

        const coverDisplay = book.cover
            ? `<img src="${book.cover}" alt="${book.title}" class="book-cover">`
            : `<div class="book-cover">No Cover</div>`;

        card.innerHTML = `
            ${coverDisplay}
            <div class="book-info">
                <h4 class="book-title">${book.title}</h4>
                <p style="color: #666; font-size: 0.9rem; margin-bottom: 1rem;">${book.description}</p>
                <a href="reader.html?book=${book.id}" class="book-read-btn">Read Now</a>
            </div>
        `;

        bookshelf.appendChild(card);
    });
}
