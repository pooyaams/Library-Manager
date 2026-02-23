import React from 'react';
import {MdErrorOutline} from "react-icons/md";

function FormError({message}) {
    if (!message) return null;

    return (
        <span className="flex gap-x-1 items-center pl-2 text-red-600 text-sm font-inter mt-2 tracking-wide">
            <MdErrorOutline className={"font-inter-bold"}/>
            {message}
        </span>
    )
}

export default FormError;