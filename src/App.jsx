
import React, { useEffect, useState } from "react";

import {
    getAllBooks,
    getBookById,
    getBookByTitle,
    addBook,
    updateBook,
    deleteBook
} from "./BookService";

import "./App.css";


function App() {

    

    // Stores all books fetched from the backend
    const [books, setBooks] = useState([]);

    // Stores the details entered in the form
    const [book, setBook] = useState({
        title: "",
        author: "",
        category: "",
        price: ""
    });

  
    const [editId, setEditId] = useState(null);

    const [search, setSearch] = useState("");

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState("All");


    const categories = [
        "All",
        ...new Set(
            books.map((book) => book.category)
        )
    ];



    useEffect(() => {
        loadBooks();
    }, []);


    const loadBooks = async () => {

        setLoading(true);

        try {

            const data = await getAllBooks();

            setBooks(data);
            setMessage("");

        } catch (error) {

            setMessage(error.message);

        } finally {

            setLoading(false);
        }
    };


      const handleChange = (e) => {

        const { name, value } = e.target;

        setBook({
            ...book,
            [name]: value
        });
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

    
            const bookData = {
                ...book,
                price: Number(book.price)
            };

            if (editId !== null) {

      
                await updateBook(editId, bookData);

                setMessage("Book updated successfully!");

            } else {

        
                await addBook(bookData);

                setMessage("Book added successfully!");
            }

            // Clear the form
            resetForm();

   
            await loadBooks();

        } catch (error) {

            setMessage(error.message);
        }
    };


    const handleEdit = (selectedBook) => {

        setBook({
            title: selectedBook.title,
            author: selectedBook.author,
            category: selectedBook.category,
            price: selectedBook.price
        });

        setEditId(selectedBook.id);

        setMessage("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };



    const handleDelete = async (id) => {

    
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

       
            await deleteBook(id);

            setMessage("Book deleted successfully!");

         
            if (editId === id) {
                resetForm();
            }

            await loadBooks();

        } catch (error) {

            setMessage(error.message);
        }
    };



    const handleSearch = async () => {

        const searchValue = search.trim();

        if (!searchValue) {

            await loadBooks();
            return;
        }

        setLoading(true);

        try {

            let result;

            // Check whether search value is a number
            if (/^\d+$/.test(searchValue)) {

                // Search by ID
                result = await getBookById(searchValue);

            } else {

                // Search by title
                result = await getBookByTitle(searchValue);
            }

            // Display the matching book
            setBooks([result]);

            setMessage("");

        } catch (error) {

            setBooks([]);

            setMessage(error.message);

        } finally {

            setLoading(false);
        }
    };


    // ==========================================
    // 10. RESET FORM
    // ==========================================

    const resetForm = () => {

        setBook({
            title: "",
            author: "",
            category: "",
            price: ""
        });

        setEditId(null);
    };



    const filteredBooks = books.filter((book) => {

        // Display all books when All is selected
        if (selectedCategory === "All") {
            return true;
        }

        // Display only books matching selected category
        return book.category === selectedCategory;

    });



    return (

        <div className="container">

            {}

            <header>

                <h1>Book Management System</h1>

                <p>Manage your book collection easily</p>

            </header>


            {}

            {message && (

                <div className="message">

                    {message}

                </div>

            )}


            {}

            <div className="form-container">

                <h2>
                    {editId !== null
                        ? "Update Book"
                        : "Add New Book"}
                </h2>


                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="title"
                        placeholder="Book Title"
                        value={book.title}
                        onChange={handleChange}
                        required
                    />


                    <input
                        type="text"
                        name="author"
                        placeholder="Author"
                        value={book.author}
                        onChange={handleChange}
                        required
                    />


                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={book.category}
                        onChange={handleChange}
                        required
                    />


                    <input
                        type="number"
                        name="price"
                        placeholder="Price"
                        min="0"
                        step="0.01"
                        value={book.price}
                        onChange={handleChange}
                        required
                    />


                    <div className="form-buttons">

                        <button type="submit">

                            {editId !== null
                                ? "Update Book"
                                : "Add Book"}

                        </button>


                        {editId !== null && (

                            <button
                                type="button"
                                className="cancel"
                                onClick={resetForm}
                            >

                                Cancel

                            </button>

                        )}

                    </div>

                </form>

            </div>


            {}

            <div className="search-container">

                <h2>Search Books</h2>


                <div className="search-box">

                    <input
                        type="text"
                        placeholder="Enter Book ID or Title"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => {

                            if (e.key === "Enter") {
                                handleSearch();
                            }

                        }}
                    />


                    <button onClick={handleSearch}>

                        Search

                    </button>


                    <button
                        className="show-all"
                        onClick={() => {

                            setSearch("");
                            loadBooks();

                        }}
                    >

                        Show All

                    </button>

                </div>

            </div>


            {}

            <div className="filter-container">

                <h2>Filter Books by Category</h2>


                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >

                    {categories.map((category) => (

                        <option key={category} value={category}>

                            {category === "All"
                                ? "All Categories"
                                : category}

                        </option>

                    ))}

                </select>

            </div>


            {}

            <div className="table-container">

                <h2>Book List</h2>


                {loading ? (

                    <p className="loading">

                        Loading books...

                    </p>

                ) : (

                    <table>

                        <thead>

                            <tr>

                                <th>ID</th>
                                <th>Title</th>
                                <th>Author</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Actions</th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredBooks.length === 0 ? (

                                <tr>

                                    <td colSpan="6">

                                        No books found

                                    </td>

                                </tr>

                            ) : (

                                filteredBooks.map((b) => (

                                    <tr key={b.id}>

                                        <td>{b.id}</td>

                                        <td>{b.title}</td>

                                        <td>{b.author}</td>

                                        <td>{b.category}</td>

                                        <td>₹{b.price}</td>


                                        <td className="actions">

                                            <button
                                                className="edit"
                                                onClick={() => handleEdit(b)}
                                            >

                                                Edit

                                            </button>


                                            <button
                                                className="delete"
                                                onClick={() => handleDelete(b.id)}
                                            >

                                                Delete

                                            </button>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                )}

            </div>

        </div>

    );

}

export default App;
