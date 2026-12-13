document.addEventListener('DOMContentLoaded', loadBooks);

const defaultBooks = [
    { id: 1, title: 'الأمير الصغير', author: 'أنطوان دو سانت إكزوبيري' },
    { id: 2, title: 'مادة الكيمياء', author: 'وزارة التعليم' },
    { id: 3, title: 'مادة الرياضيات', author: 'وزارة التعليم' },
    { id: 4, title: 'مادة اللغة الإنجليزية', author: 'وزارة التعليم' }
];

function addBook() {
    const titleInput = document.getElementById('bookTitle');
    const authorInput = document.getElementById('bookAuthor');
    
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (title === '' || author === '') {
        alert('الرجاء إدخال اسم الكتاب واسم المؤلف');
        return;
    }

    const book = { id: Date.now(), title, author };
    saveBook(book);
    renderBook(book);

    titleInput.value = '';
    authorInput.value = '';
}

function renderBook(book) {
    const bookList = document.getElementById('bookList');
    const li = document.createElement('li');
    li.setAttribute('data-id', book.id);
    
    li.innerHTML = `
        <div>
            <strong>${book.title}</strong> - <small>${book.author}</small>
        </div>
        <button class="delete-btn" onclick="deleteBook(${book.id})">حذف</button>
    `;
    
    bookList.appendChild(li);
}

function saveBook(book) {
    let books = JSON.parse(localStorage.getItem('kitabi_books')) || [];
    books.push(book);
    localStorage.setItem('kitabi_books', JSON.stringify(books));
}

function loadBooks() {
    let books = JSON.parse(localStorage.getItem('kitabi_books'));

    if (books === null) {
        books = defaultBooks;
        localStorage.setItem('kitabi_books', JSON.stringify(books));
    }

    books.forEach(book => renderBook(book));
}

function deleteBook(id) {
    let books = JSON.parse(localStorage.getItem('kitabi_books')) || [];
    books = books.filter(book => book.id !== id);
    localStorage.setItem('kitabi_books', JSON.stringify(books));
    
    const item = document.querySelector(`li[data-id="${id}"]`);
    if (item) item.remove();
}
