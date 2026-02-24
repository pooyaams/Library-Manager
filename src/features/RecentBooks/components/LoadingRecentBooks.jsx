import React from 'react';
import RecentBooksRowSkeleton from "./RecentBooksRowSkeleton.jsx";

function LoadingRecentBooks() {
    return (
        <>
            <RecentBooksRowSkeleton/>
            <RecentBooksRowSkeleton/>
            <RecentBooksRowSkeleton/>
            <RecentBooksRowSkeleton/>
            <RecentBooksRowSkeleton/>
        </>
    );
}

export default LoadingRecentBooks;