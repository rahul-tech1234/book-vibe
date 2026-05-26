//import { use } from "react";
import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookAppContext } from "../../BookContext/BookContext";
//const BooksPromise=fetch('/booksData.json').then((res)=>res.json()) 
const BookDetails = () => {
    const { id } =useParams();
    const books=useLoaderData();
    console.log(books);
    const expectedBook=books.find(book=> book.bookId==id);
    const {author,bookName,category,image,publisher,review,tags,totalPages,yearOfPublishing}= expectedBook;
    const {handleMarkAsRead,handleWisList}=useContext(BookAppContext);


    return (
        <div className="grid grid-cols-2 bg-base-100 shadow-sm w-10/12 mx-auto mt-5">
            <figure className="flex items-center justify-center bg-gray-100 rounded-2xl">
                <img src={image} alt="Albam" className="h-100" />    
            </figure> 
            <div className="card-body space-y-3">
                <h2 className="card-title text-2xl">{bookName}</h2>
                <h2 className="card-title">By :{author}</h2>
                <p className="py-2 border-y">{category}</p>
                <p>Review: {review}</p>
                <div className="flex items-center justify-start gap-2">
                {
                    tags.map((tag,i)=><div key={i} className="badge text-green-500 bg-green-100 font-bold">{tag}</div>)
                }
                </div>
                <div className="border-t space-y-3">
                    <div className="flex justify-start items-center gap-2">
                        <span>Number Of Pager:</span><span>{totalPages}</span>
                    </div>
                    <div className="flex justify-start items-center gap-2">
                        <span>Publisher:</span><span>{publisher}</span>
                    </div>
                    <div className="flex justify-start items-center gap-2">
                        <span>YearOfPublishing:</span><span>{yearOfPublishing}</span>
                    </div>
                    <div className="flex items-center gap-2">
                    <button className="btn" onClick={()=>handleMarkAsRead(expectedBook)}>Mark as Read</button>
                    <button className="btn btn-primary" onClick={()=>handleWisList(expectedBook)}>Add to Wishlist</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;