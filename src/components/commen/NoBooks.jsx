import React from 'react';
import {BsInboxes} from "react-icons/bs";

function NoBooks() {
    return (
        <div className="col-span-full text-center py-12 text-slate-500 dark:text-slate-400 mt-10">
            <BsInboxes className={"w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-600"}/>
            <p className="text-lg mb-2">Your library is empty</p>
            <p className="text-sm">Start by adding some books to your collection.</p>
        </div>
    );
}

export default NoBooks;