import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addAppointment } from '../../utils/appointments';

const DoctorDetails = () => {
    const { id } = useParams();
    const data = useLoaderData();

    const idData = data.find(doctor => String(doctor.id) === id);
    const [notice, setNotice] = React.useState('');

    if (!idData) {
        return <div className='container-pad py-20 text-center'><h1 className='text-3xl font-bold'>Doctor not found</h1></div>;
    }

    const handleBookAppointment = () => {
        const result = addAppointment(idData.id);
        setNotice(result.added ? 'Appointment booked successfully.' : 'You already booked this doctor.');
        window.dispatchEvent(new Event('appointments-updated'));
        window.setTimeout(() => setNotice(''), 3500);
    };

    return (
        <div className='container-pad py-10 md:py-16'>
            {notice && (
                <div className='fixed right-5 top-24 z-50 rounded-xl bg-slate-900 px-5 py-4 text-sm font-semibold text-white shadow-2xl'>
                    {notice}
                </div>
            )}
            <button onClick={() => window.history.back()} className='mb-6 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-emerald-700'>
                ← Back to doctors
            </button>
            <section className='soft-card grid overflow-hidden rounded-[2rem] lg:grid-cols-[.8fr_1.2fr]'>
                <div className='flex items-center justify-center bg-gradient-to-br from-emerald-50 to-sky-50 p-8 md:p-12'>
                    <img src={idData.image} alt={idData.name} className='h-72 w-72 rounded-full object-cover ring-[12px] ring-white shadow-2xl md:h-80 md:w-80' />
                </div>
                <div className='p-6 md:p-10'>
                    <div className='flex flex-wrap items-center gap-3'>
                        <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${idData.available ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                            <span className={idData.available ? 'status-dot' : 'status-dot offline'}></span>
                            {idData.available ? 'Available Today' : 'Currently Unavailable'}
                        </span>
                        <span className='rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700'>★ {idData.rating} ({idData.totalReviews} reviews)</span>
                    </div>
                    <h1 className='mt-5 text-3xl font-black tracking-tight text-slate-900 md:text-4xl'>{idData.name}</h1>
                    <p className='mt-2 font-medium text-slate-500'>{idData.education}</p>
                    <div className='mt-5 flex flex-wrap gap-2'>
                        {idData.speciality.map(speciality => (
                            <span key={speciality} className='rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700'>{speciality}</span>
                        ))}
                    </div>
                    <p className='mt-6 leading-7 text-slate-600'>{idData.about}</p>
                    <div className='mt-6 grid gap-4 sm:grid-cols-2'>
                        <div className='rounded-2xl border border-slate-100 bg-slate-50 p-4'>
                            <p className='text-xs font-bold uppercase tracking-wider text-slate-400'>Workplace</p>
                            <p className='mt-1 font-bold text-slate-800'>{idData.workplace}</p>
                        </div>
                        <div className='rounded-2xl border border-slate-100 bg-slate-50 p-4'>
                            <p className='text-xs font-bold uppercase tracking-wider text-slate-400'>Registration</p>
                            <p className='mt-1 font-bold text-slate-800'>{idData.registrationNumber}</p>
                        </div>
                    </div>
                    <div className='mt-6'>
                        <p className='mb-3 text-sm font-bold text-slate-800'>Available on</p>
                        <div className='flex flex-wrap gap-2'>
                            {idData.availability.map(day => (
                                <span key={day} className='rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700'>{day}</span>
                            ))}
                        </div>
                    </div>
                    <div className='mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center'>
                        <div>
                            <p className='text-xs font-bold uppercase tracking-wider text-slate-400'>Consultation fee</p>
                            <p className='mt-1 text-2xl font-black text-slate-900'>৳ {idData.fee}</p>
                        </div>
                        <button onClick={handleBookAppointment} className='btn min-w-52 rounded-xl border-0 bg-emerald-700 px-6 text-white shadow-lg shadow-emerald-100 hover:bg-emerald-800'>
                            Book Appointment
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DoctorDetails;