import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { getAppointments, removeAppointment } from '../../utils/appointments';

const Appointments = () => {
    const doctors = useLoaderData();
    const [savedAppointments, setSavedAppointments] = useState(() => getAppointments());

    const appointments = savedAppointments
        .map(saved => ({
            ...saved,
            doctor: doctors.find(doctor => String(doctor.id) === String(saved.id))
        }))
        .filter(item => item.doctor);

    const totalFees = appointments.reduce((total, item) => total + Number(item.doctor.fee || 0), 0);
    const maxFee = Math.max(...appointments.map(item => Number(item.doctor.fee || 0)), 1);

    const handleCancel = doctorId => {
        const nextAppointments = removeAppointment(doctorId);
        setSavedAppointments(nextAppointments);
        window.dispatchEvent(new Event('appointments-updated'));
    };

    return (
        <div className='container-pad py-10 md:py-16'>
            <div className='mx-auto max-w-2xl text-center'>
                <span className='text-sm font-bold uppercase tracking-[0.2em] text-emerald-700'>Your care plan</span>
                <h1 className='section-title mt-3'>My Appointments</h1>
                <p className='mt-5 text-slate-600'>Review your upcoming consultations and manage booked doctors.</p>
            </div>

            {appointments.length ? (
                <div className='mt-10 grid gap-6 lg:grid-cols-[1fr_360px]'>
                    <div className='space-y-4'>
                        {appointments.map(({ doctor, bookedAt }) => (
                            <article key={doctor.id} className='soft-card flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-center'>
                                <img src={doctor.image} alt={doctor.name} className='h-24 w-24 rounded-2xl object-cover' />
                                <div className='min-w-0 flex-1'>
                                    <div className='flex flex-wrap items-center gap-2'>
                                        <h2 className='text-xl font-black text-slate-900'>{doctor.name}</h2>
                                        <span className='rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700'>Confirmed</span>
                                    </div>
                                    <p className='mt-1 text-sm text-slate-500'>{doctor.speciality.join(' · ')}</p>
                                    <p className='mt-2 text-sm font-semibold text-slate-700'>{doctor.workplace}</p>
                                    <p className='mt-1 text-xs text-slate-400'>
                                        Booked {new Date(bookedAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className='flex items-center justify-between gap-4 sm:flex-col sm:items-end'>
                                    <p className='text-lg font-black text-slate-900'>৳ {doctor.fee}</p>
                                    <button onClick={() => handleCancel(doctor.id)} className='btn btn-sm rounded-lg border-red-100 bg-red-50 text-red-600 hover:border-red-200 hover:bg-red-100'>
                                        Cancel
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>

                    <aside className='soft-card h-fit rounded-2xl p-6'>
                        <h2 className='text-lg font-black text-slate-900'>Booking overview</h2>
                        <div className='mt-5 grid grid-cols-2 gap-3'>
                            <div className='rounded-xl bg-emerald-50 p-4'>
                                <p className='text-2xl font-black text-emerald-700'>{appointments.length}</p>
                                <p className='mt-1 text-xs font-bold text-emerald-800'>Appointments</p>
                            </div>
                            <div className='rounded-xl bg-sky-50 p-4'>
                                <p className='text-2xl font-black text-sky-700'>৳ {totalFees}</p>
                                <p className='mt-1 text-xs font-bold text-sky-800'>Total fee</p>
                            </div>
                        </div>

                        <div className='mt-7'>
                            <div className='flex items-end gap-3 border-b border-l border-slate-200 px-2 pb-2'>
                                {appointments.map(({ doctor }) => (
                                    <div key={doctor.id} className='flex flex-1 flex-col items-center gap-2'>
                                        <div
                                            className='w-full max-w-12 rounded-t-lg bg-emerald-500'
                                            style={{ height: `${Math.max(24, (Number(doctor.fee) / maxFee) * 120)}px` }}
                                            title={`${doctor.name}: ৳${doctor.fee}`}
                                        ></div>
                                        <span className='max-w-12 truncate text-[10px] font-bold text-slate-500'>{doctor.name.replace('Dr. ', '')}</span>
                                    </div>
                                ))}
                            </div>
                            <p className='mt-3 text-center text-xs font-semibold text-slate-400'>Consultation fee chart</p>
                        </div>
                    </aside>
                </div>
            ) : (
                <div className='soft-card mt-10 rounded-[2rem] px-6 py-16 text-center'>
                    <div className='mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl'>📅</div>
                    <h2 className='mt-5 text-2xl font-black text-slate-900'>No appointments yet</h2>
                    <p className='mt-2 text-slate-500'>Choose a doctor and book your first consultation.</p>
                    <Link to='/' className='btn mt-6 rounded-xl border-0 bg-emerald-700 px-7 text-white'>Find a Doctor</Link>
                </div>
            )}
        </div>
    );
};

export default Appointments;
