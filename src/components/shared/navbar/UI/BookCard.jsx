import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";
const BookCard = ({book}) => {
    return (
           <Link to={`/bookDetails/${book.bookId}`} key={book.bookId}  className="card bg-base-100 shadow-sm">
  <figure className="p-6">
    <img
      src={book.image}
      alt={book.bookName}
      className="rounded-xl h-62.5" />
  </figure>
  <div className="card-body">
    <div className="flex items-center gap-3">
    {book.tags.map((tag,i)=><div key={i} className="badge text-green-500 bg-green-100 font-bold">{tag}</div>)}
    </div>
    <h2 className="card-title font-bold text-xl">
      {book.bookName}
    </h2>
    <p className="font-semibold text-lg">{book.author}</p>
    <div className="card-actions justify-between border-t border-dashed pt-4 border-gray-300 text-xl">
      <div className="font-semibold">{book.category}</div>
      <div className="flex items-center gap-2">{book.rating}<FaRegStar /></div>
    </div>
  </div>
</Link>
    );
};

export default BookCard;