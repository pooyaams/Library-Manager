import React, {useState} from 'react';
import {Outlet} from "react-router";
import Sidebar from "../commen/Sidebar.jsx";
import Topbar from "../commen/Topbar.jsx";
import ScrollToTop from "../commen/ScrollToTop.jsx";

function MainLayout() {
    const [sidebar, setSidebar] = useState('close');

    const toggleSidebar = () => {
        setSidebar(prev => (prev === 'open' ? 'close' : 'open'));
    }

    return (
        <main className='w-full min-h-screen flex bg-slate-200 dark:bg-slate-900'>
            <title>Library Manager</title>

            <ScrollToTop/>

            <Topbar toggleSidebar={toggleSidebar}/>

            <Sidebar sideBarStatus={sidebar} toggleSidebar={toggleSidebar} />

            <div className="content flex-1 max-lg:mt-20 lg:ml-72">
                <Outlet/>
            </div>
        </main>
    );
}

export default MainLayout;