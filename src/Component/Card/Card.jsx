import React from 'react';
import { useNavigate } from 'react-router';

const Card = ({ singleData }) => {

    const navigate = useNavigate();

    return (
        <div>

            <article className="doctor-card card mx-auto w-full max-w-sm overflow-hidden rounded-[1.5rem]">
                <figure className="bg-gradient-to-br from-emerald-50 to-sky-50 px-8 pt-8">
                    <img
                        src={singleData.image}
                        alt={singleData.name}
                        className="h-44 w-44 rounded-full object-cover ring-8 ring-white shadow-lg" />
                </figure>
                <div className='flex flex-wrap justify-center gap-2 px-5 py-5'>
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold ${singleData.available ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                        <span className={singleData.available ? 'status-dot' : 'status-dot offline'}></span>
                        {singleData.available ? 'Available Today' : 'Unavailable'}
                    </span>
                    <span className='rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-700'>{singleData.experience} Experience</span>
                </div>
                <div className="card-body items-center text-center px-6 pb-7 pt-0">
                    <h2 className="card-title text-xl text-slate-900">{singleData.name}</h2>
                    <p className='text-sm font-medium text-slate-500'>{singleData.education}</p>
                    <div className='mt-3 rounded-xl border border-dashed border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500'>
                        Reg. No: {singleData.registrationNumber}
                    </div>
                    <button onClick={() => navigate(`/doctorDetails/${singleData.id}`)} className="btn mt-5 w-full rounded-xl border-0 bg-slate-900 text-white hover:bg-emerald-700">
                        View Details
                    </button>
                </div>
            </article>

        </div>
    );
};

export default Card;