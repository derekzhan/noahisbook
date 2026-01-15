document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('book');

    if (!bookId) {
        alert('No book specified!');
        window.location.href = 'index.html';
        return;
    }

    const book = booksData.find(b => b.id === bookId);
    if (!book) {
        alert('Book not found!');
        window.location.href = 'index.html';
        return;
    }

    initReader(book);
});

let currentPageIndex = 0;
let currentBook = null;

function initReader(book) {
    currentBook = book;
    currentPageIndex = 0; // Start at first page

    // Set Header Info
    document.title = `${book.title} - Reading`;
    document.getElementById('book-title').textContent = book.title;
    document.getElementById('total-pages').textContent = book.pages.length;

    // Initial Render
    showPage(currentPageIndex);

    // Event Listeners
    document.getElementById('prev-btn').addEventListener('click', prevPage);
    document.getElementById('next-btn').addEventListener('click', nextPage);

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prevPage();
        if (e.key === 'ArrowRight') nextPage();
    });
}

function showPage(index) {
    if (!currentBook) return;

    // Bounds check
    if (index < 0) index = 0;
    if (index >= currentBook.pages.length) index = currentBook.pages.length - 1;

    currentPageIndex = index;

    const imgElement = document.getElementById('current-image');
    const loader = document.getElementById('page-loader');

    // Show loader while image loads
    loader.style.display = 'block';
    imgElement.style.opacity = '0.5';

    imgElement.src = currentBook.pages[index];

    imgElement.onload = () => {
        loader.style.display = 'none';
        imgElement.style.opacity = '1';
    };

    // Update UI numbers
    document.getElementById('current-page').textContent = index + 1;

    // Update Button States
    document.getElementById('prev-btn').disabled = (index === 0);
    document.getElementById('prev-btn').style.opacity = (index === 0) ? '0.3' : '1';

    document.getElementById('next-btn').disabled = (index === currentBook.pages.length - 1);
    document.getElementById('next-btn').style.opacity = (index === currentBook.pages.length - 1) ? '0.3' : '1';

    // Preload next image
    if (index < currentBook.pages.length - 1) {
        const preloadImg = new Image();
        preloadImg.src = currentBook.pages[index + 1];
    }
}

function nextPage() {
    if (currentPageIndex < currentBook.pages.length - 1) {
        showPage(currentPageIndex + 1);
    }
}

function prevPage() {
    if (currentPageIndex > 0) {
        showPage(currentPageIndex - 1);
    }
}
