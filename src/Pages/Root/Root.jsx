import React from 'react';
import { Outlet } from 'react-router';
import Nav from '../../Component/Header/Nav';
import Footer from '../../Component/Footer/Footer';

const Root = () => {
    return (
        <div className='site-shell'>
            <Nav></Nav>

            <main className='site-main'>
                <Outlet></Outlet>
            </main>

            <Footer></Footer>
        </div>
    );
};

export default Root;