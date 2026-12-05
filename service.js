
var books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", price: 299 },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", price: 350 },
    { id: 3, title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: 250 },
    { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", price: 450 },
    { id: 5, title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", price: 399 },
    { id: 6, title: "Cosmos", author: "Carl Sagan", category: "Science", price: 500 },
    { id: 7, title: "Sapiens", author: "Yuval Noah Harari", category: "History", price: 550 },
    { id: 8, title: "The Diary of a Young Girl", author: "Anne Frank", category: "History", price: 299 },
    { id: 9, title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", price: 475 },
    { id: 10, title: "Clean Code", author: "Robert C. Martin", category: "Technology", price: 650 },
    { id: 11, title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Technology", price: 700 },
    { id: 12, title: "JavaScript: The Good Parts", author: "Douglas Crockford", category: "Technology", price: 399 }
];

exports.attachService = function(app) {

    // GET - All books
    app.get('/books', function(req, res) {
        res.status(200).json(books);
    });


    // GET - Book by ID
    app.get('/books/:id', function(req, res) {
        var id = Number(req.params.id);

        var book = books.find(function(b) {
            return b.id === id;
        });

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);
    });

    app.get('/books/category/:category', function(req, res) {

    var category = req.params.category.toLowerCase();

    var result = books.filter(function(b) {
        return b.category.toLowerCase() === category;
    });

    res.status(200).json(result);

    });


    // GET - Book by title
    app.get('/books/title/:title', function(req, res) {
        var title = req.params.title.toLowerCase();

        var book = books.find(function(b) {
            return b.title.toLowerCase() === title;
        });

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);
    });


    // POST - Add new book
    app.post('/books', function(req, res) {

        var newBook = {
            id: books.length
                ? Math.max(...books.map(b => b.id)) + 1
                : 1,

            title: req.body.title,
            author: req.body.author,
            category: req.body.category,
            price: Number(req.body.price)
        };

        if (
            !newBook.title ||
            !newBook.author ||
            !newBook.category ||
            req.body.price === undefined ||
            !Number.isFinite(newBook.price) ||
            newBook.price < 0
        ) {
            return res.status(400).json({
                message: "Please provide valid book details"
            });
        }

        books.push(newBook);

        res.status(201).json({
            message: "Book added successfully",
            book: newBook
        });
    });


    // PUT - Update existing book
    app.put('/books/:id', function(req, res) {

        var id = Number(req.params.id);

        var book = books.find(function(b) {
            return b.id === id;
        });

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        var price = Number(req.body.price);

        if (
            !req.body.title ||
            !req.body.author ||
            !req.body.category ||
            req.body.price === undefined ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            return res.status(400).json({
                message: "Please provide valid book details"
            });
        }

        book.title = req.body.title;
        book.author = req.body.author;
        book.category = req.body.category;
        book.price = price;

        res.status(200).json({
            message: "Book updated successfully",
            book: book
        });
    });


    // DELETE - Delete book
    app.delete('/books/:id', function(req, res) {

        var id = Number(req.params.id);

        var index = books.findIndex(function(b) {
            return b.id === id;
        });

        if (index === -1) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        var deletedBook = books.splice(index, 1);

        res.status(200).json({
            message: "Book deleted successfully",
            book: deletedBook[0]
        });
    });

};
