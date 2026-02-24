import React, {useContext} from 'react';
import Skeleton, {SkeletonTheme} from "react-loading-skeleton";
import ThemeContext from "../../../context/ThemeContext.jsx";

function BookCardSkeleton() {

    const{theme} = useContext(ThemeContext);

    return (
        <SkeletonTheme baseColor={theme === "light" ? "rgb(203 213 225)" : "rgb(51 65 85)"} highlightColor={theme === "light" ? "rgb(241 245 249)" : "rgb(71 85 105)"}>
            <div  className={"flex flex-col hover:-translate-y-2 transition duration-200 delay-75 cursor-pointer"}>
                <div className={"w-full md:h-60 bg-white dark:bg-slate-800 overflow-hidden rounded-t-2xl"}>
                    <Skeleton className={"!w-full md:!h-60 !aspect-square !bg-cover !overflow-hidden !rounded-t-2xl !my-0"}/>
                </div>
                <div className={"p-2.5 md:p-4 bg-white dark:bg-slate-800 rounded-b-2xl"}>
                    <div className={"flex flex-col items-start gap-y-2"}>
                        <Skeleton count={2} className={"!w-50 !h-5"}/>
                    </div>
                    <div className={"flex justify-between items-center pt-4"}>
                        <Skeleton className={"!w-20 !h-5"}/>
                        <Skeleton className={"!w-20 !h-5"}/>
                    </div>
                </div>
            </div>
        </SkeletonTheme>
    );
}

export default BookCardSkeleton;