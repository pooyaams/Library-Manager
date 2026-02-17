import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import Description from "../features/TitleHeader/components/Description.jsx";

function Dashboard() {
    return (
        <div className="p-4 md:p-8">
            <TitleHeader>
                <Title title={"Welcome back!"}/>
                <Description text={"Here`s what`s happening in your library today."}/>
            </TitleHeader>
        </div>
    );
}

export default Dashboard;