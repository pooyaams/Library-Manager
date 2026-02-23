import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import Description from "../features/TitleHeader/components/Description.jsx";
import AddBookForm from "../features/AddBookForm/AddBookForm.jsx";

function AddBook() {

    return (
        <div className="p-4 md:p-8">
            <TitleHeader>
                <div className={"flex flex-col gap-y-2"}>
                    <Title title={"Add New Book"} />
                    <Description text={"Fill in the details to add a new book to your library."}/>
                </div>
            </TitleHeader>

            <AddBookForm/>
        </div>
    );
}

export default AddBook;