import React from 'react';
import clsx from "clsx";

function Badge({type}) {
    return (
        <div className={clsx(
            type === "Available" ?
                "text-emerald-400 bg-emerald-800/30" : "bg-orange-800/30 text-orange-500",
                "rounded-full text-sm md:text-base px-3 py-1"
            )}>
            {type}
        </div>
    );
}

export default Badge;