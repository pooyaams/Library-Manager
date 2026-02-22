import React from 'react';
import {FaChevronDown} from "react-icons/fa";
import Loader from "../../../components/commen/Loader.jsx";

function LoadMoreBtn({onClick, isLoading}) {
    return (
        <div className={"flex items-center justify-center mt-6"}>
            <button onClick={onClick} className={"w-40 h-13 flex items-center justify-center gap-2 border border-violet-800 bg-violet-400/10 hover:bg-violet-500/10 text-violet-500 text-lg cursor-pointer rounded-lg"}>
                {isLoading ? "Loading" : "Load More"}
                {isLoading ? <Loader/> : <FaChevronDown className={"size-5"}/>}

            </button>
        </div>
    );
}

export default LoadMoreBtn;