import React, { useMemo, useState } from 'react';
import Hero from '../Hero/Hero';
import { useLoaderData } from 'react-router';
import Card from '../Card/Card';
import TotalCounters from '../Counters/TotalCounters';
import TotalReview from '../Counters/TotalReview';
import Patients from '../Counters/Patients';
import TotalStuff from '../Counters/TotalStuff';

const Home = () => {
    const data = useLoaderData()
    const [visibleCount, setVisibleCount] = useState(6);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredData = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return data;
        return data.filter(doctor =>
            doctor.name.toLowerCase().includes(query) ||
            doctor.speciality.some(item => item.toLowerCase().includes(query))
        );
    }, [data, searchQuery]);

    const handleSeeMore = () => {
        setVisibleCount(prev => prev + 6)
    }

    const handleSeeLess = () => {
        setVisibleCount(6)
    }

    return (
        <div>
            <Hero onSearch={setSearchQuery}></Hero>

            <section id='doctors' className='container-pad py-14 md:py-20'>
                <div className='mx-auto max-w-2xl text-center'>
                    <span className='text-sm font-bold uppercase tracking-[0.2em] text-emerald-700'>Our specialists</span>
                    <h1 className='section-title mt-3'>Meet our trusted doctors</h1>
                    <p className='mt-5 text-slate-600'>Browse verified professionals and choose the right specialist for your health needs.</p>
                </div>

                {filteredData.length ? (
                    <div className='mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
                        {filteredData.slice(0, visibleCount).map(singleData =>
                            <Card key={singleData.id} singleData={singleData}></Card>
                        )}
                    </div>
                ) : (
                    <div className='soft-card mt-10 rounded-2xl p-10 text-center'>
                        <h2 className='text-xl font-bold'>No doctors found</h2>
                        <p className='mt-2 text-slate-500'>Try another name or specialty.</p>
                        <button onClick={() => setSearchQuery('')} className='btn mt-5 border-0 bg-emerald-700 text-white'>Clear search</button>
                    </div>
                )}

                {filteredData.length > 6 && (
                    <div className='text-center mt-10'>
                        {visibleCount < filteredData.length ? (
                            <button onClick={handleSeeMore} className='btn rounded-full border-0 bg-emerald-700 px-8 text-white shadow-lg shadow-emerald-100'>
                                See More Doctors
                            </button>
                        ) : (
                            <button onClick={handleSeeLess} className='btn btn-outline rounded-full border-slate-300 px-8 text-slate-700'>
                                Show Less
                            </button>
                        )}
                    </div>
                )}
            </section>

            <section className='border-y border-slate-100 bg-white/70 py-14 md:py-20'>
                <div className='container-pad'>
                    <div className='mx-auto max-w-2xl text-center'>
                        <span className='text-sm font-bold uppercase tracking-[0.2em] text-emerald-700'>Why choose us</span>
                        <h2 className='section-title mt-3'>Care you can count on</h2>
                        <p className='mt-5 text-slate-600'>Quality healthcare support, trusted professionals, and a seamless booking experience.</p>
                    </div>
                    <div className='mt-10 grid grid-cols-2 gap-4 md:grid-cols-4'>
                    <TotalCounters></TotalCounters>
                    <TotalReview></TotalReview>
                    <Patients></Patients>
                    <TotalStuff></TotalStuff>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;