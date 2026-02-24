import React, {useContext} from 'react';
import Skeleton, {SkeletonTheme} from "react-loading-skeleton";
import ThemeContext from "../../../context/ThemeContext.jsx";

function BorrowedBooksRowSkeleton() {

    const {theme} = useContext(ThemeContext);

    return (
        <SkeletonTheme baseColor={theme === "light" ? "rgb(203 213 225)" : "rgb(51 65 85)"}
                       highlightColor={theme === "light" ? "rgb(241 245 249)" : "rgb(71 85 105)"}>
            <div
                className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-4 lg:p-6 cursor-pointer hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row gap-4">
                    <Skeleton className={'!w-16 !h-20 !rounded-lg'}/>
                    <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                            <div>
                                <Skeleton className={'!w-50 !h-5 !rounded-lg'} count={2}/>
                            </div>

                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                            <div>
                                <Skeleton className={'!w-20 !h-5 !rounded-lg'}/>
                            </div>
                            <div>
                                <Skeleton className={'!w-20 !h-5 !rounded-lg'}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SkeletonTheme>
    );
}

export default BorrowedBooksRowSkeleton;