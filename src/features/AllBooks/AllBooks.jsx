import React from 'react';
import BookCardSkeleton from "./components/BookCardSkeleton.jsx";

function AllBooks({children}) {
    return (
        <section className={"grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 pt-6"}>
            {children}
        </section>
    );
}

export default AllBooks;