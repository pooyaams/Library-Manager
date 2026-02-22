import React from 'react';
import BooksRow from "./components/BooksRow.jsx";
import {useInfiniteQuery, useQuery} from "@tanstack/react-query";
import {getBooks} from "../../services/api.js";
import NoBooks from "../../components/commen/NoBooks.jsx";

function RecentBooks() {

    const {data: books, isLoading} = useQuery({
        queryKey: ["recentBooks"],
        queryFn: getBooks,
    });

    return (
        <section className="flex flex-col bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-gray-700 mt-10">
            <header className="text-gray-900 dark:text-white text-xl md:text-2xl font-inter-medium border-b border-gray-200 dark:border-gray-700">
                <h4 className="p-6">Recent Books</h4>
            </header>
            <main className="divide-y divide-gray-200 dark:divide-gray-700">
                {
                    isLoading ? <NoBooks/> : books.data.slice(0, 5).map((book) => <BooksRow key={book.id} book={book} />)
                }
            </main>
        </section>
    );
}

export default RecentBooks;