import React from 'react';
import TitleHeader from "../features/TitleHeader/TitleHeader.jsx";
import Title from "../features/TitleHeader/components/Title.jsx";
import Description from "../features/TitleHeader/components/Description.jsx";
import Overview from "../features/Overview/Overview.jsx";
import OverviewCard from "../features/Overview/components/OverviewCard.jsx";
import {FaBook, FaCheckCircle, FaClock} from "react-icons/fa";
import RecentBooks from "../features/RecentBooks/RecentBooks.jsx";
import useStatistics from "../hooks/useStatistics.jsx";

function Dashboard() {

    const {totalCount, availableCount, borrowedCount} = useStatistics();

    return (
        <div className="p-4 md:p-8">
            <TitleHeader>
                <div className={"flex flex-col gap-y-2"}>
                    <Title title={"Welcome back!"}/>
                    <Description text={"Here`s what`s happening in your library today."}/>
                </div>

            </TitleHeader>

            <Overview>
                <OverviewCard title={"Total Books"} count={totalCount} Icon={FaBook} iconBgColor={"bg-purple-800/20"} iconColor={"text-purple-600"}/>
                <OverviewCard title={"Currently Borrowed"} count={borrowedCount} Icon={FaClock} iconBgColor={"bg-amber-100 dark:bg-amber-900/30"} iconColor={"text-amber-600 dark:text-amber-400"}/>
                <OverviewCard title={"Available"} count={availableCount} Icon={FaCheckCircle} iconBgColor={"bg-emerald-100 dark:bg-emerald-900/30"} iconColor={"text-emerald-600 dark:text-emerald-400"}/>
            </Overview>

            <RecentBooks/>
        </div>
    );
}

export default Dashboard;