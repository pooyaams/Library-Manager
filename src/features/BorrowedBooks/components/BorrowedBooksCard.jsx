import React from 'react';

function BorrowedBooksCard({book, onclick}) {
    return (
        <div
            onClick={onclick}
            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 lg:p-6 cursor-pointer hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row gap-4">
                <img src={book.cover} alt={book.title} className={"w-16 h-20 rounded-lg flex items-center justify-center text-white text-2xl font-bold shrink-0"}/>
                <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                        <div>
                            <h3 className="font-semibold text-slate-800 dark:text-white">{book.title}</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{book.author}</p>
                        </div>

                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                        <div>
                            <p className="text-slate-400 dark:text-slate-500">Borrowed by</p>
                            <p className="font-medium text-slate-700 dark:text-slate-300">{book.borrowerDetails.name}</p>
                        </div>
                        <div>
                            <p className="text-slate-400 dark:text-slate-500">Due date</p>
                            <p className="font-medium text-slate-700 dark:text-slate-300">{book.borrowerDetails.returnDate}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BorrowedBooksCard;