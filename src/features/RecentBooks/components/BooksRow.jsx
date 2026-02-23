import React from 'react';
import Badge from "../../../components/commen/badge.jsx";

function BooksRow({book, onClick}) {
    return (
        <div onClick={onClick} className="flex justify-between items-center p-4 md:p-6 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
            <div className="flex items-center gap-x-3 md:gap-x-5">
                <img src={book.cover} alt="book-image" loading="lazy" className="w-15 h-17 md:w-18 md:h-20 rounded-lg"/>
                <div className="space-y-2">
                    <p className="text-gray-900 dark:text-white text-md md:text-xl font-inter-bold line-clamp-1">{book.title}</p>
                    <p className="text-gray-400 dark:text-gary-700 text-sm md:text-md line-clamp-1">{book.author}</p>
                </div>
            </div>
            <div>
                <Badge type={book.status}/>
            </div>
        </div>
    );
}

export default BooksRow;