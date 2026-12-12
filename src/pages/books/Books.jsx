
import { useEffect, useState } from "react";
import { getBooks } from "../../services/bookService";

export default function Books() {

    // Store books from Laravel
    const [books, setBooks] = useState([]);

    // Loading status
    const [loading, setLoading] = useState(true);

    // Error message
    const [error, setError] = useState("");

    // Fetch API function
    const fetchBooks = async () => {
        try {
            const response = await getBooks();

            // Laravel API response
            const data = response.data ?? response;

            // Save API data
            setBooks(Array.isArray(data) ? data : []);

        } catch (error) {
            setError(error.response?.data?.message || "Failed to load books");
        } finally {
            setLoading(false);
        }
    };

    // Run when page opens
    useEffect(() => {
        fetchBooks();
    }, []);

    // Loading
    if (loading) return <h3>Loading...</h3>;

    // Error
    if (error) return <p>{error}</p>;

    return (
        <div className="container mt-4">

            <h2>Books List</h2>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Book Information</th>
                    </tr>
                </thead>

                <tbody>
                    {books.map((book) => (
                        <tr key={book.id}>
                            <td>{book.id}</td>

                            {/* Display actual API fields */}
                            <td>
                                <pre>
                                    {JSON.stringify(book, null, 2)}
                                </pre>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}
