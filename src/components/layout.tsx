import React from 'react';
import Header from "./header";
import {Outlet} from "react-router";

const Layout = () => {
    return (
        <div className={'container'}>
            <header>
                <Header/>
            </header>
            <section className={'content'}>
                <Outlet/>
            </section>
        </div>
    );
};

export default Layout;