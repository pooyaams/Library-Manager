import React, {useContext} from 'react';
import {FaMoon, FaSun} from "react-icons/fa";
import clsx from "clsx";
import ThemeContext from "../../context/ThemeContext.jsx";

function ThemeButton({withText}) {
    const {theme, toggleTheme} = useContext(ThemeContext);

    return (
        <button onClick={toggleTheme} className={clsx({"w-full": withText}, "flex items-center gap-x-5 cursor-pointer text-gray-900 dark:text-white hover:bg-slate-200 dark:hover:bg-violet-600/20 p-4 rounded-lg")}>
            {theme === "dark" ? <FaSun className="size-6"/> : <FaMoon className="size-6"/>}
            {withText && <span className="text-lg font-inter-medium">
                {theme === "dark" ? "Light Mode": "Dark Mode"}
            </span>}
        </button>
    );
}

export default ThemeButton;