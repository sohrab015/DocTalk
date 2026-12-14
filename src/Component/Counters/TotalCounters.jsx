
import React from 'react';
import Counter from '../Counter/Counter';
import img  from '../../assets/C001-assets/success-doctor.png'

const TotalCounters = () => {
    return (
        <div className='soft-card flex min-h-44 flex-col items-center justify-center rounded-2xl p-5 text-center'>
            <img src={img} alt='Doctors' className='h-12 w-12' />
            <p className='mt-3 text-3xl font-black text-slate-900'><Counter end={199}/><span className='text-emerald-600'>+</span></p>
            <p className='mt-1 text-sm font-semibold text-slate-500'>Doctors</p>
        </div>
    );
};

export default TotalCounters;
