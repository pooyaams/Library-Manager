import React from 'react';
import {Outlet} from "react-router";
import Sidebar from "../commen/Sidebar.jsx";


function MainLayout() {
    return (
        <main className='w-full h-full flex'>

            <Sidebar/>

            <div className="content flex-1 bg-slate-200 dark:bg-slate-900">
                <Outlet/>
            </div>
        </main>
    );
}

export default MainLayout;