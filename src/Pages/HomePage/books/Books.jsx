//import { useContext } from "react";
//import { BookAppContext } from "../../../BookContext/BookContext";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import 'react-tabs/style/react-tabs.css';
import ListedReadList from "../../../components/ListedBooks/ListedReadList";
import ListedWishList from "../../../components/ListedBooks/ListedWishList";
import { useState } from "react";
const Books = () => {
    //const {storeBooks,wishesList}=useContext(BookAppContext);
    //console.log(storeBooks,wishesList)
     const [sortingType,setSortingType]=useState('');
    return (
            <div className="w-10/12 mx-auto m-y-3">

<div className="flex justify-center">
    <div className="dropdown dropdown-end">
  <div tabIndex={0} role="button" className="btn m-1">Sort By  ⬇️</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=>setSortingType('pages')}><a>Pages</a></li>
    <li onClick={()=>setSortingType('rating')}><a>Rating</a></li>
  </ul>
</div>
</div>



            <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      <ListedReadList sortingType={sortingType}></ListedReadList>
    </TabPanel>
    <TabPanel>
      <ListedWishList sortingType={sortingType}></ListedWishList>
    </TabPanel>
  </Tabs> 




            </div>
    );
};

export default Books;