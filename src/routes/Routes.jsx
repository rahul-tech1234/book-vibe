import { createBrowserRouter } from "react-router"
import MainLayout from "../layout/MainLayout"
import Books from "../Pages/HomePage/books/Books"
import HomePage from "../Pages/HomePage/HomePage"
import ErrorPage from "../Pages/ErrorPage/ErrorPage"
import BookDetails from "../Pages/BookDetails/BookDetails"
import PageToRead from "../Pages/PageToRead/PageToRead"
export const router=createBrowserRouter([
  {
  path:'/',
  element: <MainLayout />,
  children: [
    {
      index:true,
      element:<HomePage />,
    },
    {
      path:'/books',
      element:<Books />
    },
    {
      path:'/bookDetails/:id',
      Component: BookDetails,
      loader: ()=>fetch('/booksData.json'),
    },
    {
      path: '/page-to-read',
      element: <PageToRead></PageToRead>
    }
  ],
  errorElement: <ErrorPage />
},
  
])