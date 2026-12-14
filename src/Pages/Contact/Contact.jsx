import React, { useState } from 'react';

const Contact = () => {
    const [sent, setSent] = useState(false);

    const handleSubmit = event => {
        event.preventDefault();
        setSent(true);
        event.currentTarget.reset();
    };

    return (
        <div className='container-pad py-10 md:py-16'>
            <div className='mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]'>
                <div className='grid lg:grid-cols-[.42fr_.58fr]'>
                    <aside className='relative overflow-hidden bg-slate-950 p-8 text-white md:p-10'>
                        <div className='absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl'></div>
                        <div className='relative'>
                            <span className='text-xs font-bold uppercase tracking-[0.2em] text-emerald-400'>Support center</span>
                            <h1 className='mt-3 text-4xl font-black tracking-tight'>Let’s talk</h1>
                            <p className='mt-4 leading-7 text-slate-300'>Our care team is ready to help with appointments, services, and general questions.</p>
                        </div>
                        <div className='relative mt-10 space-y-5'>
                            <div className='rounded-2xl border border-white/10 bg-white/5 p-4'>
                                <p className='text-xs font-bold uppercase tracking-wider text-slate-400'>Phone</p>
                                <a href='tel:+8801234567890' className='mt-2 block font-bold text-white hover:text-emerald-300'>+880 1234 567890</a>
                            </div>
                            <div className='rounded-2xl border border-white/10 bg-white/5 p-4'>
                                <p className='text-xs font-bold uppercase tracking-wider text-slate-400'>Email</p>
                                <a href='mailto:care@doctalk.com' className='mt-2 block font-bold text-white hover:text-emerald-300'>care@doctalk.com</a>
                            </div>
                            <div className='rounded-2xl border border-white/10 bg-white/5 p-4'>
                                <p className='text-xs font-bold uppercase tracking-wider text-slate-400'>Hours</p>
                                <p className='mt-2 font-bold text-white'>Sat–Thu, 9:00 AM–8:00 PM</p>
                            </div>
                        </div>
                    </aside>

                    <div className='p-6 md:p-10'>
                        <h2 className='text-2xl font-black text-slate-900'>Send us a message</h2>
                        <p className='mt-2 text-sm text-slate-500'>Complete the form and our team will get back to you.</p>
                        {sent && (
                            <div className='mt-5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-700'>
                                Thank you. Your message has been received.
                            </div>
                        )}
                        <form className='mt-6 grid gap-4' onSubmit={handleSubmit}>
                            <div className='grid gap-4 sm:grid-cols-2'>
                                <label className='text-sm font-bold text-slate-700'>
                                    Name
                                    <input name='name' required className='input mt-2 w-full rounded-xl border-slate-200 bg-slate-50' placeholder='Your name' />
                                </label>
                                <label className='text-sm font-bold text-slate-700'>
                                    Email
                                    <input name='email' required className='input mt-2 w-full rounded-xl border-slate-200 bg-slate-50' type='email' placeholder='you@example.com' />
                                </label>
                            </div>
                            <label className='text-sm font-bold text-slate-700'>
                                Topic
                                <select name='topic' className='select mt-2 w-full rounded-xl border-slate-200 bg-slate-50'>
                                    <option>General inquiry</option>
                                    <option>Appointment support</option>
                                    <option>Medical service</option>
                                    <option>Technical issue</option>
                                </select>
                            </label>
                            <label className='text-sm font-bold text-slate-700'>
                                Message
                                <textarea name='message' required className='textarea mt-2 h-32 w-full rounded-xl border-slate-200 bg-slate-50' placeholder='Tell us how we can help...' />
                            </label>
                            <button type='submit' className='btn rounded-xl border-0 bg-emerald-700 text-white hover:bg-emerald-800'>Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
