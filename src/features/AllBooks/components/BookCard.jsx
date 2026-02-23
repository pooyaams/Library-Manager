import React from 'react';
import Badge from "../../../components/commen/badge.jsx";

function BookCard({book, onclick}) {
    return (
        <div onClick={onclick} className={"flex flex-col hover:-translate-y-2 transition duration-200 delay-75 rounded-2xl border border-gray-200 dark:border-gray-700 cursor-pointer"}>
            <div>
                <img src={book.cover} alt="" className={"w-full md:h-60 aspect-square bg-cover overflow-hidden rounded-t-2xl"}/>
            </div>
            <div className={"p-2.5 md:p-4 bg-white dark:bg-slate-800 rounded-b-2xl"}>
                <div className={"flex flex-col items-start gap-y-2"}>
                    <h4 className={"text-gray-900 dark:text-white text-md md:text-xl font-inter-bold line-clamp-1"}>{book.title}</h4>
                    <span className={"text-gray-400 dark:text-gary-700 text-sm md:text-sm line-clamp-1"}>{book.author}</span>
                </div>
                <div className={"flex justify-between items-center pt-4"}>
                    <span className={"text-gray-300 dark:text-gray-600 text-xs md:text-base line-clamp-1 px-1"}>{book.genre}</span>
                    <Badge type={book.status}/>
                </div>
            </div>
        </div>
    );
}

export default BookCard;