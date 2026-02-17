import React from 'react';
import Badge from "../../../components/commen/badge.jsx";

function BooksRow({book}) {
    return (
        <div className="flex justify-between items-center p-4 md:p-6 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
            <div className="flex items-center gap-x-3 md:gap-x-5">
                <img src="/images.jpg" alt="book-image" className="w-15 h-17 md:w-18 md:h-20 rounded-lg"/>
                <div className="space-y-2">
                    <p className="text-gray-900 dark:text-white text-md md:text-xl font-inter-bold line-clamp-1">book test 1</p>
                    <p className="text-gray-400 dark:text-gary-700 text-sm md:text-md line-clamp-1">pooya amirsadeghi</p>
                </div>
            </div>
            <div>
                <Badge type="Available"/>
            </div>
        </div>
    );
}

export default BooksRow;