const API = 'http://localhost:5000/books';

async function loadBooks() {
  const res = await fetch(API);
  const books = await res.json();
  const list = document.getElementById('book-list');
  list.innerHTML = '';

  books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';

    card.innerHTML = `
      <div class="book-info">
        <h3>${book.title}</h3>
        <p>${book.author}</p>
      </div>
      <div class="stars" id="stars-${book._id}">
        ${[1,2,3,4,5].map(n => `
          <span class="${n <= book.rating ? 'filled' : ''}" 
                onclick="rateBook('${book._id}', ${n})">★</span>
        `).join('')}
      </div>
      <div class="actions">
        <button class="read-btn ${book.isRead ? 'read' : 'unread'}" 
                onclick="toggleRead('${book._id}', ${book.isRead})">
          ${book.isRead ? '✅ Read' : 'Unread'}
        </button>
        <button class="delete-btn" onclick="deleteBook('${book._id}')">🗑️</button>
      </div>
    `;

    list.appendChild(card);
  });
}

async function addBook() {
  const title = document.getElementById('title').value.trim();
  const author = document.getElementById('author').value.trim();
  if (!title || !author) return alert('Fill in both fields!');

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, author })
  });

  document.getElementById('title').value = '';
  document.getElementById('author').value = '';
  loadBooks();
}

async function rateBook(id, rating) {
  await fetch(`${API}/${id}/rating`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rating })
  });
  loadBooks();
}

async function toggleRead(id, current) {
  await fetch(`${API}/${id}/read`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ isRead: !current })
  });
  loadBooks();
}

async function deleteBook(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadBooks();
}

loadBooks();