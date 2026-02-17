import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";

function Borrowed() {
    return (
        <div className="p-4 md:p-8">
            <TitleHeader>
                <Title title={"Borrowed Books"} />
            </TitleHeader>
        </div>
    );
}

export default Borrowed;