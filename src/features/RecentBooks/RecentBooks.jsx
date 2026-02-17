import React from 'react';
import BooksRow from "./components/BooksRow.jsx";

function RecentBooks() {
    return (
        <section className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-gray-700 mt-10">
            <header className="text-gray-900 dark:text-white text-xl md:text-2xl font-inter-medium border-b border-gray-200 dark:border-gray-700">
                <h4 className="p-6">Recent Books</h4>
            </header>
            <main className="divide-y divide-gray-200 dark:divide-gray-700">
                <BooksRow/>
                <BooksRow/>
                <BooksRow/>
                <BooksRow/>
            </main>
        </section>
    );
}

export default RecentBooks;