import React from 'react';
import {FaBook, FaBookOpen, FaHome, FaPlus, FaRegClock} from "react-icons/fa";
import {NavLink} from "react-router";
import clsx from "clsx";
import ThemeButton from "./ThemeButton.jsx";

function Sidebar() {
    return (
        <>
            <aside className="fixed lg:sticky z-50 w-90 max-lg:w-64 max-lg:-left-64 flex flex-col h-screen bg-white dark:bg-slate-800 border-r border-slate-300 dark:border-slate-700">
                <header className="flex items-center gap-4 border-b border-slate-300 dark:border-slate-700 px-8 py-6 max-lg:px-5">
                    <div className='bg-violet-600 p-2 rounded-xl'>
                        <FaBookOpen className='size-8 max-lg:size-5 text-white'/>
                    </div>
                    <h2 className="text-2xl max-lg:text-xl font-inter-semibold text-gray-900 dark:text-white">
                        Library Manager
                    </h2>
                </header>
                <main className="flex-1 p-6 max-lg:py-2">
                    <div className="flex flex-col gap-y-2">
                        <NavLink to={"/"} className={({isActive}) => clsx(isActive ? "bg-slate-200 dark:bg-violet-600/20" : "", "w-full flex items-center gap-x-5 hover:bg-slate-200 dark:hover:bg-violet-600/20 p-4 rounded-lg font-inter-medium")}>
                            <FaHome className="size-7 max-lg:size-6 text-gray-900 dark:text-white"/>
                            <span className="text-xl max-lg:text-lg text-gray-900 dark:text-white">Dashboard</span>
                        </NavLink>
                        <NavLink to={"/books"} className={({isActive}) => clsx(isActive ? "bg-slate-200 dark:bg-violet-600/20" : "", "w-full flex items-center gap-x-5 hover:bg-slate-200 dark:hover:bg-violet-600/20 p-4 rounded-lg font-inter-medium")}>
                            <FaBook className="size-7 max-lg:size-6 text-gray-900 dark:text-white"/>
                            <span className="text-xl max-lg:text-lg text-gray-900 dark:text-white">Books</span>
                        </NavLink>
                        <NavLink to={"/borrowed"} className={({isActive}) => clsx(isActive ? "bg-slate-200 dark:bg-violet-600/20" : "", "w-full flex items-center gap-x-5 hover:bg-slate-200 dark:hover:bg-violet-600/20 p-4 rounded-lg font-inter-medium")}>
                            <FaRegClock className="size-7 max-lg:size-6 text-gray-900 dark:text-white"/>
                            <span className="text-xl max-lg:text-lg text-gray-900 dark:text-white">Borrowed</span>
                        </NavLink>
                        <NavLink to={"/addNewBook"} className={({isActive}) => clsx(isActive ? "bg-slate-200 dark:bg-violet-600/20" : "", "w-full flex items-center gap-x-5 hover:bg-slate-200 dark:hover:bg-violet-600/20 p-4 rounded-lg font-inter-medium")}>
                            <FaPlus className="size-7 max-lg:size-6 text-gray-900 dark:text-white"/>
                            <span className="text-xl max-lg:text-lg text-gray-900 dark:text-white">Add Book</span>
                        </NavLink>
                    </div>
                </main>
                <footer className="max-lg:hidden p-6 border-t border-slate-300 dark:border-slate-700">
                    <ThemeButton withText={true}/>
                </footer>
            </aside>
            
            <div className="hidden lg:hidden w-full h-screen z-40 fixed inset-0 bg-black/40 backdrop-blur"></div>
        </>
    );
}

export default Sidebar;