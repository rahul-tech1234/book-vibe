
import { use } from "react";
import BookCard from "../UI/BookCard";
const BooksPromise=fetch('/booksData.json').then((res)=>res.json()) 
const AllBooks = () => {
    const books =use(BooksPromise);
    //console.log(books,'books');
    return (
        <div className="w-10/12 mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">Books</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {
                books.map(book=> <BookCard key={book.bookId} book={book}></BookCard>)
            }    
            </div>        
        </div>
    );
};

export default AllBooks;


