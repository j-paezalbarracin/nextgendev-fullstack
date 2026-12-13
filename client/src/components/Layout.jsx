import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import SidebarLeft from './SidebarLeft';
import SidebarRight from './SidebarRight';

const Layout = () => {
    return (
        <div className="h-screen flex flex-col bg-white overflow-hidden">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <SidebarLeft />
                <main className="flex-1 overflow-y-auto bg-white p-6 scrollbar-hide">
                    <Outlet />
                </main>
                <SidebarRight />
            </div>
        </div>
    );
};

export default Layout;