import React, {useContext} from 'react';
import clsx from "clsx";
import Skeleton, {SkeletonTheme} from "react-loading-skeleton";
import ThemeContext from "../../../context/ThemeContext.jsx";

function OverviewCard({title, count, Icon, iconBgColor, iconColor}) {
    const {theme} = useContext(ThemeContext);

    return (
        <div
            className="flex flex-col items-start gap-y-2 p-6 md:p-8 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className={clsx(iconBgColor, "p-4 rounded-xl")}>
                <Icon className={clsx(iconColor, "size-8")}/>
            </div>
            <h4 className="text-gray-700 dark:text-gray-400 text-md">{title}</h4>
            <SkeletonTheme baseColor={theme === "light" ? "rgb(203 213 225)" : "rgb(51 65 85)"} highlightColor={theme === "light" ? "rgb(241 245 249)" : "rgb(71 85 105)"}>
                {
                    count === -1 ? <Skeleton className={"!w-20 !h-5 rounded-lg"}/> :
                        <span className="font-bold text-2xl md:text-3xl text-gray-900 dark:text-white">{count}</span>
                }
            </SkeletonTheme>
        </div>
    );
}

export default OverviewCard;