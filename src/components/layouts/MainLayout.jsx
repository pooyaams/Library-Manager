import React from 'react';
import {Outlet} from "react-router";
import Sidebar from "../commen/Sidebar.jsx";
import Topbar from "../commen/Topbar.jsx";

function MainLayout() {
    return (
        <main className='w-full min-h-screen flex bg-slate-200 dark:bg-slate-900'>
            <Topbar />

            <Sidebar/>

            <div className="content flex-1 max-lg:mt-20">
                <Outlet/>
            </div>
        </main>
    );
}

export default MainLayout;