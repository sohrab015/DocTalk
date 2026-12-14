import React from 'react';
import { Link, useNavigate, useRouteError } from 'react-router';

const Error = () => {
    const navigate = useNavigate();
    const error = useRouteError();

    return (
        <div className='relative min-h-screen overflow-hidden bg-slate-950 px-5 py-16 text-white'>
            <div className='absolute left-[-100px] top-[-120px] h-80 w-80 rounded-full bg-emerald-500/20 blur-3xl'></div>
            <div className='absolute bottom-[-100px] right-[-100px] h-96 w-96 rounded-full bg-sky-500/15 blur-3xl'></div>
            <div className='relative mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center text-center'>
                <div className='relative'>
                    <span className='text-[9rem] font-black leading-none tracking-tighter text-white/5 md:text-[13rem]'>404</span>
                    <div className='absolute inset-0 flex items-center justify-center'>
                        <div className='flex h-28 w-28 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-5xl backdrop-blur-sm'>
                            🩺
                        </div>
                    </div>
                </div>
                <p className='mt-2 text-xs font-bold uppercase tracking-[0.3em] text-emerald-400'>Page not found</p>
                <h1 className='mt-4 text-3xl font-black md:text-5xl'>This page needs a different prescription.</h1>
                <p className='mt-5 max-w-xl leading-7 text-slate-400'>
                    The page you are looking for does not exist or may have moved.
                    {error?.statusText ? ` (${error.statusText})` : ''}
                </p>
                <div className='mt-8 flex flex-wrap justify-center gap-3'>
                    <button onClick={() => navigate(-1)} className='btn rounded-xl border border-white/15 bg-white/5 px-6 text-white hover:bg-white/10'>
                        Go Back
                    </button>
                    <Link to="/" className='btn rounded-xl border-0 bg-emerald-500 px-6 text-slate-950 hover:bg-emerald-400'>
                        Return Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Error;