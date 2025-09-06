// Book array
let books = [
  { title: "Book 1", author: "test", pages: 22, read: true },
  { title: "My Book", author: "name2", pages: 44, read: false }
];

// DOM elements
const bookContainer = document.getElementById('bookContainer');
const modalOverlay = document.getElementById('modalOverlay');
const addBookForm = document.getElementById('addBookForm');
const openModal = document.getElementById('openModal');
const closeModal = document.getElementById('closeModal');

// Function to render books
function renderBooks() {
  bookContainer.innerHTML = "";
  books.forEach((book, index) => {
    const card = document.createElement('div');
    card.classList.add('book-card');
    card.innerHTML = `
      <h3>"${book.title}"</h3>
      <p>${book.author}</p>
      <p>${book.pages} pages</p>
      <button class="${book.read ? 'read' : 'not-read'}" onclick="toggleRead(${index})">
        ${book.read ? 'Read' : 'Not read'}
      </button>
      <button class="remove-btn" onclick="removeBook(${index})">Remove</button>
    `;
    bookContainer.appendChild(card);
  });
}

// Toggle read status
function toggleRead(index) {
  books[index].read = !books[index].read;
  renderBooks();
}

// Remove book
function removeBook(index) {
  books.splice(index, 1);
  renderBooks();
}

// Add book
addBookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = parseInt(document.getElementById('pages').value);
  const read = document.getElementById('readStatus').checked;

  books.push({ title, author, pages, read });
  renderBooks();
  modalOverlay.style.display = 'none';
  addBookForm.reset();
});

// Open/Close modal
openModal.addEventListener('click', () => modalOverlay.style.display = 'flex');
closeModal.addEventListener('click', () => modalOverlay.style.display = 'none');

// Initial render
renderBooks();
