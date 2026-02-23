import React from 'react';
import {FaMagnifyingGlass} from "react-icons/fa6";

function Search({searchValue, setSearchValue, placeholder}) {
    return (
        <div className={"relative"}>
            <FaMagnifyingGlass className={"absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400"}/>
            <input type="text" value={searchValue} onInput={(e) => setSearchValue(e.target.value)} placeholder={placeholder} className={"w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"}/>
        </div>
    );
}

export default Search;