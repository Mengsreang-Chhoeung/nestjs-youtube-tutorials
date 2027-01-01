// Step 1: no boundary. Any code can reach into the catalog's data.

const books = [{ id: 'b1', title: 'Clean Code', available: true }];

// "Lending" code changes the catalog's data directly.
function borrow(bookId: string): void {
  const book = books.find((item) => item.id === bookId);
  if (book) {
    book.available = false; // the rule "check availability first" was forgotten
  }
}

borrow('b1');
borrow('b1'); // borrowing the same book twice is silently allowed
console.log(books);
