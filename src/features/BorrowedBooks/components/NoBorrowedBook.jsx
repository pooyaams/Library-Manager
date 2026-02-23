import React from 'react';
import {FaCheckCircle} from "react-icons/fa";

function NoBorrowedBook() {
    return (
        <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            <FaCheckCircle className={"w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600"}/>
            <p className="text-lg mb-2">No borrowed books</p>
            <p className="text-sm">All books are currently available.</p>
        </div>
    );
}

export default NoBorrowedBook;