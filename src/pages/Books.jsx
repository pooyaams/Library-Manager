import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";

function Books() {
    return (
        <div className="p-4 md:p-8">

            <TitleHeader>
                <Title title={"All Books"} />
            </TitleHeader>
        </div>
    );
}

export default Books;