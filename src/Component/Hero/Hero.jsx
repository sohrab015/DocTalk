import React, { useState } from 'react';
import img from "../../assets/C001-assets/banner-img-1.png"

const Hero = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = event => {
        event.preventDefault();
        onSearch(query);
        document.getElementById('doctors')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className='container-pad py-8 md:py-12'>
            <section className='hero-panel hero-grid relative overflow-hidden rounded-[2rem] px-6 py-10 md:px-12 md:py-14'>
                <div className='absolute right-[-120px] top-[-150px] h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl'></div>
                <div className='relative z-10 grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr]'>
                    <div>
                        <div className='mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm'>
                            <span className='status-dot'></span>
                            Trusted care, whenever you need it
                        </div>
                        <h1 className='max-w-3xl text-4xl font-black leading-[1.05] tracking-tight text-slate-900 md:text-6xl'>
                            Dependable care, backed by trusted professionals.
                        </h1>
                        <p className='mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg'>
                            Find experienced doctors across leading specialties and book appointments in just a few clicks.
                        </p>
                        <form onSubmit={handleSubmit} className='mt-8 flex max-w-xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60 sm:flex-row'>
                            <input
                                value={query}
                                onChange={event => setQuery(event.target.value)}
                                type='search'
                                placeholder='Search doctor or specialty'
                                className='input border-0 bg-transparent px-4 outline-none focus:outline-none'
                            />
                            <button type='submit' className='btn border-0 rounded-xl bg-emerald-700 px-6 text-white hover:bg-emerald-800'>
                                Search
                            </button>
                        </form>
                    </div>
                    <div className='relative mx-auto w-full max-w-md'>
                        <div className='absolute inset-6 rounded-full bg-emerald-200/40 blur-2xl'></div>
                        <img className='relative z-10 mx-auto w-full drop-shadow-2xl' src={img} alt='Doctor providing medical care' />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hero;