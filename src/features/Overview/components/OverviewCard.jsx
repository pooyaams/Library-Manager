import React from 'react';
import clsx from "clsx";

function OverviewCard({title, count, Icon, iconBgColor, iconColor}) {
    return (
        <div className="flex flex-col items-start gap-y-2 p-6 md:p-8 bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className={clsx(iconBgColor, "p-4 rounded-xl")}>
                <Icon className={clsx(iconColor, "size-8")} />
            </div>
            <h4 className="text-gray-700 dark:text-gray-400 text-md">{title}</h4>
            <span className="font-bold text-2xl md:text-3xl text-gray-900 dark:text-white">{count}</span>
        </div>
    );
}

export default OverviewCard;