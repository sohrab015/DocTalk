import React from 'react';

const articles = [
    {
        category: 'Healthy Living',
        title: 'Healthy habits that fit a busy schedule',
        description: 'Small, repeatable choices add up. Start with a consistent sleep time, a glass of water after waking, and 20 minutes of walking on most days.',
        points: ['Aim for 7–8 hours of sleep', 'Move for at least 20 minutes', 'Choose balanced, regular meals']
    },
    {
        category: 'Medical Guide',
        title: 'When should you consult a specialist?',
        description: 'Persistent symptoms, repeated test results, or concerns that affect daily life are good reasons to seek specialist guidance rather than wait.',
        points: ['Symptoms lasting more than a week', 'Recurrent or worsening pain', 'Family history of major illness']
    },
    {
        category: 'Appointments',
        title: 'Preparing for your first appointment',
        description: 'A little preparation helps your doctor understand your concerns clearly and gives you more useful answers during a short consultation.',
        points: ['Bring previous prescriptions', 'Write down your symptoms', 'Prepare two or three key questions']
    },
    {
        category: 'Prevention',
        title: 'Why regular health checkups matter',
        description: 'Routine screening can identify changing health patterns early, when lifestyle adjustments or treatment are often easier to manage.',
        points: ['Review blood pressure yearly', 'Know your screening history', 'Discuss changes with your doctor']
    },
    {
        category: 'Mental Wellness',
        title: 'Simple ways to manage daily stress',
        description: 'Stress is easier to handle with a simple routine. Breathe slowly, take screen breaks, and share persistent concerns with someone you trust.',
        points: ['Take regular screen breaks', 'Practice slow breathing', 'Maintain social connection']
    },
    {
        category: 'Nutrition',
        title: 'Build a balanced plate',
        description: 'A balanced meal is not complicated: include colorful vegetables, a quality protein source, and a measured portion of whole grains.',
        points: ['Fill half the plate with vegetables', 'Choose whole grains regularly', 'Stay hydrated through the day']
    }
];

const Blogs = () => (
    <div className='container-pad py-10 md:py-16'>
        <div className='mx-auto max-w-2xl text-center'>
            <span className='text-sm font-bold uppercase tracking-[0.2em] text-emerald-700'>Health journal</span>
            <h1 className='section-title mt-3'>Useful tips for everyday wellness</h1>
        </div>
        <div className='mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {articles.map((article, index) => (
                <article key={article.title} className='doctor-card flex flex-col rounded-2xl p-6'>
                    <div className='flex items-center justify-between'>
                        <div className='flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-sm font-black text-emerald-700'>0{index + 1}</div>
                        <span className='rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-700'>{article.category}</span>
                    </div>
                    <h2 className='mt-5 text-xl font-black leading-7 text-slate-900'>{article.title}</h2>
                    <p className='mt-3 leading-7 text-slate-600'>{article.description}</p>
                    <ul className='mt-5 space-y-2 border-t border-slate-100 pt-5'>
                        {article.points.map(point => (
                            <li key={point} className='flex items-start gap-2 text-sm font-semibold text-slate-700'>
                                <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500'></span>
                                {point}
                            </li>
                        ))}
                    </ul>
                </article>
            ))}
        </div>
    </div>
);

export default Blogs;
