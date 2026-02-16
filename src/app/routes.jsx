import {createBrowserRouter} from "react-router";
import MainLayout from "../components/layouts/MainLayout.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import Books from "../pages/Books.jsx";
import Borrowed from "../pages/Borrowed.jsx";
import AddBook from "../pages/AddBook.jsx";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout/>,
        children: [
            {
                index: true,
                element: <Dashboard/>,
            },
            {
                path: '/books',
                element: <Books/>,
            },
            {
                path: '/borrowed',
                element: <Borrowed/>,
            },
            {
                path: '/addNewBook',
                element: <AddBook/>,
            },
            {
                path: '/*',
                element: <div className="flex justify-center mt-15 text-red-500 font-inter-bold text-3xl">Page Not Found.</div>
            }
        ]
    }
])