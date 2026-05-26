const getAllReadListFromLocalDB=()=>{
    const allReadList=localStorage.getItem('');
    //console.log(allReadList,'read list localDB');
    if (allReadList) return JSON.parse(allReadList);
    return [];
}
const addReadListToLocalDB = (book) => {
    const allBooks=getAllReadListFromLocalDB();
    const isAlreadyExist=allBooks.find(bk=>bk.bookId===book.bookId);
    if (!isAlreadyExist) {
        allBooks.push(book);
        localStorage.setItem('readlist', JSON.stringify(allBooks));
    }
};
export { getAllReadListFromLocalDB, addReadListToLocalDB };