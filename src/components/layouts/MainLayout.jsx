import React from 'react';
import {Outlet} from "react-router";

function MainLayout(props) {
    return (
        <main>
            <Outlet/>
        </main>
    );
}

export default MainLayout;