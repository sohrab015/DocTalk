import React from 'react';

const CURRENT_YEAR = new Date().getFullYear();

const Footer = () => {
    return (
        <footer className='mt-auto border-t border-slate-200 bg-slate-950 text-slate-300'>
            <div className='container-pad py-10 md:py-12'>
                <div className='grid gap-8 md:grid-cols-3'>
                    <div>
                        <h2 className='text-xl font-black text-white'>DocTalk</h2>
                        <p className='mt-3 max-w-sm text-sm leading-6 text-slate-400'>Trusted medical guidance and easy appointment booking for better everyday care.</p>
                    </div>
                    <div>
                        <h3 className='text-sm font-bold text-white'>Quick links</h3>
                        <div className='mt-3 flex flex-col gap-2 text-sm'>
                            <a className='hover:text-emerald-400' href='/'>Home</a>
                            <a className='hover:text-emerald-400' href='/myBookings'>Appointments</a>
                            <a className='hover:text-emerald-400' href='/blogs'>Health Blog</a>
                        </div>
                    </div>
                    <div>
                        <h3 className='text-sm font-bold text-white'>Support</h3>
                        <p className='mt-3 text-sm text-slate-400'>Call: +880 1234 567890</p>
                        <p className='mt-1 text-sm text-slate-400'>Email: care@doctalk.com</p>
                    </div>
                </div>
                <div className='mt-8 border-t border-slate-800 pt-6 text-center text-xs text-slate-500'>
                    © {CURRENT_YEAR} DocTalk. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;