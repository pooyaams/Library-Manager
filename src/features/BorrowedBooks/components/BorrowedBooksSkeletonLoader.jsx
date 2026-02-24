import React from 'react';
import BorrowedBooksRowSkeleton from "./BorrowedBooksRowSkeleton.jsx";

function BorrowedBooksSkeletonLoader() {
    return (
        <>
            <BorrowedBooksRowSkeleton/>
            <BorrowedBooksRowSkeleton/>
            <BorrowedBooksRowSkeleton/>
            <BorrowedBooksRowSkeleton/>
        </>
    );
}

export default BorrowedBooksSkeletonLoader;