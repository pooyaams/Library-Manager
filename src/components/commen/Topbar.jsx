import React from 'react';
import {HiBars3} from "react-icons/hi2";
import ThemeButton from "./ThemeButton.jsx";

function Topbar({toggleSidebar}) {
    return (
        <header className="lg:hidden fixed left-0 right-0 top-0 w-full z-30 h-16 bg-slate-200 dark:bg-slate-900 shadow text-gray-900 dark:text-white">
            <div className="!w-full h-full flex space-between items-center px-4 max-md:px-2">
                {/*menu button*/}
                <button onClick={toggleSidebar}><HiBars3 className="size-7 mx-2"/></button>

                {/*title*/}
                <h2 className="flex-1 text-center text-xl font-inter-semibold">Library Manager</h2>

                {/*theme button*/}
                <ThemeButton withText={false} />
            </div>
        </header>
    );
}

export default Topbar;