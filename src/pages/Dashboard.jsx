import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import Description from "../features/TitleHeader/components/Description.jsx";
import Overview from "../features/Overview/Overview.jsx";
import OverviewCard from "../features/Overview/components/OverviewCard.jsx";
import {FaBook, FaCheckCircle, FaClock} from "react-icons/fa";

function Dashboard() {
    return (
        <div className="p-4 md:p-8">
            <TitleHeader>
                <Title title={"Welcome back!"}/>
                <Description text={"Here`s what`s happening in your library today."}/>
            </TitleHeader>

            <Overview>
                <OverviewCard title={"Total Books"} count={3} Icon={FaBook} iconBgColor={"bg-purple-800/20"} iconColor={"text-purple-500"}/>
                <OverviewCard title={"Currently Borrowed"} count={1} Icon={FaClock} iconBgColor={"bg-orange-800/20"} iconColor={"text-orange-500"}/>
                <OverviewCard title={"Available"} count={2} Icon={FaCheckCircle} iconBgColor={"bg-emerald-800/20"} iconColor={"text-emerald-600"}/>
            </Overview>
        </div>
    );
}

export default Dashboard;