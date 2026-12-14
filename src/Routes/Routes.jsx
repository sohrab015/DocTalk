import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Pages/Root/Root';
import Home from '../Component/Home/Home';
import Error from '../Component/Error/Error';
import DoctorDetails from '../Pages/DoctorDetails/DoctorDetails';
import Appointments from '../Pages/Appointments/Appointments';
import Blogs from '../Pages/Blogs/Blogs';
import Contact from '../Pages/Contact/Contact';

const doctorsLoader = () => fetch('/Doctors.json').then(res => {
    if (!res.ok) throw new Error('Could not load doctor data');
    return res.json();
});

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        errorElement: <Error></Error>,
        children: [
            {
                index: true,
                Component: Home,
                loader: doctorsLoader
            },
            {
                path: '/myBookings',
                loader: doctorsLoader,
                Component: Appointments
            },
            {
                path: '/blogs',
                Component: Blogs
            },
            {
                path: '/contact',
                Component: Contact
            },
            {
                path: '/doctorDetails/:id',
                loader: doctorsLoader,
                Component: DoctorDetails
            },
        ]
    }
])