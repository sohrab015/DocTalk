import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import image from '../../assets/C001-assets/logo.png'
import { getAppointments } from '../../utils/appointments';

const Nav = () => {
    const [appointmentCount, setAppointmentCount] = useState(() => getAppointments().length);

    useEffect(() => {
        const updateCount = () => setAppointmentCount(getAppointments().length);
        window.addEventListener('storage', updateCount);
        window.addEventListener('appointments-updated', updateCount);
        return () => {
            window.removeEventListener('storage', updateCount);
            window.removeEventListener('appointments-updated', updateCount);
        };
    }, []);

    const links = [
        ['Home', '/'],
        ['My Appointments', '/myBookings'],
        ['Blogs', '/blogs'],
        ['Contact', '/contact'],
    ];
    const renderLinks = () => links.map(([label, to]) => (
        <li key={to}>
            <NavLink to={to} end={to === '/'} className={({ isActive }) => `rounded-full px-4 py-2 text-sm font-bold transition ${isActive ? 'bg-emerald-600 text-white' : 'text-slate-800 hover:bg-slate-100 hover:text-slate-950'}`}>
                {label}
            </NavLink>
        </li>
    ));

    return (
        <header className="sticky top-0 z-40 border-b border-white/70 bg-white/75 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl">
            <div className="navbar container-pad min-h-20 px-0">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost text-slate-800 lg:hidden">
                            <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={-1}
                            className="menu menu-sm dropdown-content z-50 mt-3 w-52 rounded-2xl border border-slate-100 bg-white p-2 text-slate-800 shadow-xl">
                            {renderLinks()}
                        </ul>
                    </div>
                    <NavLink to="/" className="btn border-0 bg-transparent text-xl font-black text-slate-900 shadow-none hover:bg-transparent">
                        <img className='w-8 hidden lg:block' src={image} alt="" />DocTalk
                    </NavLink>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {renderLinks()}
                    </ul>
                </div>
                <div className="navbar-end">
                    <NavLink to="/myBookings" className="btn border-0 rounded-full bg-emerald-700 px-4 text-white shadow-none hover:bg-emerald-800 md:px-5">
                        Appointments
                        {appointmentCount > 0 && (
                            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs text-emerald-800">
                                {appointmentCount}
                            </span>
                        )}
                    </NavLink>
                </div>
            </div>
        </header>
    );
};

export default Nav;