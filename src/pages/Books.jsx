import React, {useState} from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import AllBooks from "../features/AllBooks/AllBooks.jsx";
import BookCard from "../features/AllBooks/components/BookCard.jsx";
import {useInfiniteQuery} from "@tanstack/react-query";
import {getBooks} from "../services/api.js";
import LoadMoreBtn from "../features/AllBooks/components/LoadMoreBtn.jsx";
import Search from "../components/commen/Search.jsx";
import CategorySelect from "../components/commen/CategorySelect.jsx";
import useDebounce from "../hooks/useDebounce.js";
import {serviceworker} from "globals";
import NoBooks from "../components/commen/NoBooks.jsx";
import Modal from "../features/Modal/Modal.jsx";
import useModal from "../hooks/useModal.js";
import AllBooksSkeletonLoader from "../features/AllBooks/components/AllBooksSkeletonLoader.jsx";

function Books() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const searchValue = useDebounce(search, 500);

    const {data, isLoading, hasNextPage, fetchNextPage, isFetchingNextPage} = useInfiniteQuery({
        queryKey: ["books", {search: searchValue, genre: category}],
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
                <Title title={"All Books"}/>

                <div className={"max-sm:w-full flex max-sm:flex-col gap-4"}>
                    <Search placeholder={"Search in books..."} searchValue={search} setSearchValue={setSearch}/>
                    <CategorySelect value={category} onChange={setCategory}/>
                </div>

            </TitleHeader>

            <AllBooks>
                {
                    isLoading ? <AllBooksSkeletonLoader/>: (!data?.pages[0].data.length ? <NoBooks/> : data?.pages.map((page) => (
                        page.data.map((book) => <BookCard key={book.id} book={book} onclick={() => openModal(book)}/>)
                    )))
                }
            </AllBooks>

            {hasNextPage && <LoadMoreBtn onClick={fetchNextPage} isLoading={isFetchingNextPage}/>}

            <Modal data={modalData} closeModal={closeModal}/>
        </div>
    );
}

export default Books;