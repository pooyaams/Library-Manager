import React, {useContext} from 'react';
import "react-loading-skeleton/dist/skeleton.css"
import Skeleton, {SkeletonTheme} from "react-loading-skeleton";
import ThemeContext from "../../../context/ThemeContext.jsx";

function RecentBooksRowSkeleton() {
    const {theme} = useContext(ThemeContext);

    return (
        <SkeletonTheme baseColor={theme === "light" ? "rgb(203 213 225)" : "rgb(51 65 85)"} highlightColor={theme === "light" ? "rgb(241 245 249)" : "rgb(71 85 105)"}>
            <div className="flex justify-between items-center p-4 md:p-6 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                <div className="flex items-center gap-x-3 md:gap-x-5">
                    <Skeleton className={"!w-15 !h-17 sm:!w-18 sm:!h-20 rounded-lg"}/>
                    <div className="space-y-2">
                        <Skeleton count={2} className={"!w-50 !h-5 rounded-lg"} />
                    </div>
                </div>
                <div>
                    <Skeleton className={"!w-20 !h-5 rounded-lg"}/>
                </div>
            </div>
        </SkeletonTheme>
    );
}

export default RecentBooksRowSkeleton;