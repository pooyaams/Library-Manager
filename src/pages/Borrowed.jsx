import React, {useState} from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import Search from "../components/commen/Search.jsx";
import BorrowedBooks from "../features/BorrowedBooks/BorrowedBooks.jsx";
import useDebounce from "../hooks/useDebounce.js";
import {useInfiniteQuery} from "@tanstack/react-query";
import {getBooks} from "../services/api.js";
import LoadMoreBtn from "../features/AllBooks/components/LoadMoreBtn.jsx";
import NoBorrowedBook from "../features/BorrowedBooks/components/NoBorrowedBook.jsx";
import BorrowedBooksCard from "../features/BorrowedBooks/components/BorrowedBooksCard.jsx";
import Modal from "../features/Modal/Modal.jsx";
import useModal from "../hooks/useModal.js";
import BorrowedBooksSkeletonLoader from "../features/BorrowedBooks/components/BorrowedBooksSkeletonLoader.jsx";

function Borrowed() {
    const [search, setSearch] = useState("");
    const searchValue = useDebounce(search, 500);

    const {data, isLoading, hasNextPage, fetchNextPage, isFetchingNextPage} = useInfiniteQuery({
        queryKey: ["books", {search: searchValue, status: "Borrowed", sort: "borrowerDetails.returnDate"}],
        queryFn: getBooks,
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            return lastPage.next;
        }
    });

    const {data: modalData, openModal, closeModal} = useModal();

    return (
        <div className="p-4 md:p-8">
            <TitleHeader>
                <Title title={"Borrowed Books"} />

                <Search placeholder={"Search in borrowed..."} searchValue={search} setSearchValue={setSearch} />
            </TitleHeader>

            <BorrowedBooks>
                {
                    isLoading ? <BorrowedBooksSkeletonLoader/> : data?.pages[0].data.length ? data?.pages.map((page) => (
                        page.data.map((book) => <BorrowedBooksCard key={book.id} book={book} onclick={() => openModal(book)}/>)
                    )) : <NoBorrowedBook/>
                }
            </BorrowedBooks>

            {hasNextPage && <LoadMoreBtn isLoading={isFetchingNextPage} onClick={fetchNextPage}/>}

            <Modal data={modalData} closeModal={closeModal}/>
        </div>
    );
}

export default Borrowed;