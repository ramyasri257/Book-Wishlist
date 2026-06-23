const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 5000;
const FILE = './books.json';

app.use(cors());
app.use(express.json());

// Read books from JSON file
function readBooks() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, '[]');
  }

  const data = fs.readFileSync(FILE, 'utf8');
  return JSON.parse(data);
}

// Write books to JSON file
function writeBooks(books) {
  fs.writeFileSync(FILE, JSON.stringify(books, null, 2));
}

// Test route
app.get('/', (req, res) => {
  res.send('Book Wishlist backend is running');
});

// Get all books
app.get('/books', (req, res) => {
  const books = readBooks();
  res.json(books);
});

// Add a new book
app.post('/books', (req, res) => {
  const books = readBooks();

  const newBook = {
    _id: Date.now().toString(),
    title: req.body.title,
    author: req.body.author,
    rating: 0,
    isRead: false
  };

  books.push(newBook);
  writeBooks(books);

  res.json(newBook);
});

// Update rating
app.patch('/books/:id/rating', (req, res) => {
  const books = readBooks();

  const book = books.find(b => b._id === req.params.id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  book.rating = req.body.rating;
  writeBooks(books);

  res.json(book);
});

// Toggle read status
app.patch('/books/:id/read', (req, res) => {
  const books = readBooks();

  const book = books.find(b => b._id === req.params.id);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  book.isRead = req.body.isRead;
  writeBooks(books);

  res.json(book);
});

// Delete book
app.delete('/books/:id', (req, res) => {
  const books = readBooks();

  const updatedBooks = books.filter(
    b => b._id !== req.params.id
  );

  writeBooks(updatedBooks);

  res.json({ message: 'Book deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});