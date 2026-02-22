import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import AllBooks from "../features/AllBooks/AllBooks.jsx";
import BookCard from "../features/AllBooks/components/BookCard.jsx";
import {useInfiniteQuery} from "@tanstack/react-query";
import {getBooks} from "../services/api.js";
import LoadMoreBtn from "../features/AllBooks/components/LoadMoreBtn.jsx";

function Books() {
    const {data, isSuccess, hasNextPage, fetchNextPage, isFetchingNextPage} = useInfiniteQuery({
        queryKey: ["books"],
        queryFn: getBooks,
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            return lastPage.next;
        }
    });

    return (
        <div className="p-4 md:p-8">

            <TitleHeader>
                <Title title={"All Books"}/>
            </TitleHeader>

            <AllBooks>
                {
                    isSuccess && data?.pages.map((page) => (
                        page.data.map((book) => <BookCard key={book.id} book={book} />)
                    ))
                }
            </AllBooks>

            {hasNextPage && <LoadMoreBtn onClick={fetchNextPage} isLoading={isFetchingNextPage}/>}
        </div>
    );
}

export default Books;