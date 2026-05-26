import { useState } from "react";
import { BookAppContext } from "./BookContext";
import { toast } from "react-toastify";
import { addReadListToLocalDB, getAllReadListFromLocalDB } from "../Utility/LocalBD";
const BookProvider = ({children}) => {
        const [storeBooks,setStoreBooks]=useState(() =>getAllReadListFromLocalDB() );
        const [wishesList,setWishesList]=useState([]);

        // useEffect(()=>{
        //     const getReadListFromLocalDB=getAllReadListFromLocalDB();
        //     setStoreBooks(getReadListFromLocalDB)
        //     //console.log(getReadListFromLocalDB);
        //     //setStoreBooks(getReadListFromLocalDB)
        //     //getAllReadListFromLocalDB()
        // },[])
    const handleMarkAsRead=(currentBook)=>{
        addReadListToLocalDB(currentBook);
           //console.log(currentBook);
        const isExisBook=storeBooks.find(storeBook=>((storeBook.bookId===currentBook.bookId)));
        if (isExisBook) {
            //alert(`${currentBook.bookName} book is already exist`)
            toast.warning(`${currentBook.bookName} book is already exist`);
        }else{
            setStoreBooks([...storeBooks,currentBook]);
            toast.success(`${currentBook.bookName} is added to list`)
        }
        //console.log(storeBooks);
            
    }
     const handleWisList=(currentBook)=>{
           const isExisReadList=storeBooks.find(book=>book.bookId===currentBook.bookId);
           if (isExisReadList) {
                toast.error(`${currentBook.bookName} is already in the read list`);
                return;
           }
        const isExisBook=wishesList.find(wishList=>((wishList.bookId===currentBook.bookId)));
        if (isExisBook) {
            
            toast(`${currentBook.bookName} book is already exist`);
        }else{
            setWishesList([...wishesList,currentBook]);
            toast.success(`${currentBook.bookName} is added to list`)
        }
        //console.log(wishesList);
            
    }
 
    const data={
        storeBooks,
        setStoreBooks,
        handleMarkAsRead,
        wishesList,
        setWishesList,
        handleWisList
    }
    return (
        <BookAppContext.Provider value={data}>
            {children}
            </BookAppContext.Provider>

    );
};

export default BookProvider;