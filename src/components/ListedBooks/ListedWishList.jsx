import { useContext, useEffect, useState } from "react";
import { BookAppContext } from "../../BookContext/BookContext";
import { FaRegStar } from "react-icons/fa";
import { Link } from "react-router";
const ListedWishList = ({sortingType}) => {
    const {wishesList}=useContext(BookAppContext);
    
const [filterWishList,setFilterWishList]=useState(wishesList);
    useEffect(()=>{
        if (sortingType) {
            if (sortingType==='pages') {
                const sorteData=[...wishesList].sort((a,b)=>a.totalPages-b.totalPages);
                console.log(sorteData);
                setFilterWishList(sorteData);
            }else if (sortingType==='rating') {
                const sorteData=[...wishesList].sort((a,b)=>a.rating-b.rating);
                    console.log(sorteData);
                setFilterWishList(sorteData);
            }
        }
    },[sortingType,wishesList]);
    


    return (
<div>
        
        {filterWishList.length===0?<div className="mt-4 bg-gray-200 w-[90%] mx-auto py-15 rounded text-gray-500">
                <h1 className="text-center  font-bold text-5xl ">Empty</h1></div>:
        <div className="w-10/12 mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
            {
                filterWishList.length===0?(<h1 className="text-center font-bold text-5xl ">Empty</h1>):
              wishesList.map((book)=>{
                return(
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
              })  
            }
        </div>}
        </div>
    );
};

export default ListedWishList;