import React from 'react';

function AllBooks({children}) {
    return (
        <section className={"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 xl:gap-8 pt-6"}>
            {children}
        </section>
    );
}

export default AllBooks;