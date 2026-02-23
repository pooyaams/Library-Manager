import React from 'react';

function BorrowedBooks({children}) {
    return (
        <div className={"space-y-4 pt-6"}>
            {children}
        </div>
    );
}

export default BorrowedBooks;