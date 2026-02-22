import React from 'react';
import clsx from "clsx";

function Badge({type}) {
    return (
        <div className={clsx(
            type === "Available" ?
                "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/30" : "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
                "rounded-full text-sm md:text-base px-3 py-1"
            )}>
            {type}
        </div>
    );
}

export default Badge;