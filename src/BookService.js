
const API_URL = "http://localhost:3333/books";

// GET - All books
export const getAllBooks = async () => {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Unable to fetch books");
    }

    return await response.json();
};


// GET - Book by ID
export const getBookById = async (id) => {

    const response = await fetch(`${API_URL}/${id}`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Book not found");
    }

    return data;
};


// GET - Book by Title
export const getBookByTitle = async (title) => {

    const response = await fetch(
        `${API_URL}/title/${encodeURIComponent(title)}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Book not found");
    }

    return data;
};


// POST - Add book
export const addBook = async (book) => {

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(book)

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to add book");
    }

    return data;
};


// PUT - Update book
export const updateBook = async (id, book) => {

    const response = await fetch(`${API_URL}/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(book)

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to update book");
    }

    return data;
};


// DELETE - Delete book
export const deleteBook = async (id) => {

    const response = await fetch(`${API_URL}/${id}`, {

        method: "DELETE"

    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to delete book");
    }

    return data;
};
