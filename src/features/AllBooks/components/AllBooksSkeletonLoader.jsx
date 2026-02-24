import React from 'react';
import BookCardSkeleton from "./BookCardSkeleton.jsx";

function AllBooksSkeletonLoader() {
    return (
        <>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
            <BookCardSkeleton/>
        </>
    );
}

export default AllBooksSkeletonLoader;