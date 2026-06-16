'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {
    const router = useRouter();
    const handleClick = () => {
        const pass = prompt();
        if(pass == '1234'){
            router.push('/dashboard');
        }
    }
    return (
        <div className='bg-linear-60 from-sky-100 to-sky-300 py-20 text-black rounded-2xl my-10 text-center'>
            <h1 className='font-bold text-4xl'>Wellcome to Munna's Story</h1>
            <button onClick={handleClick} className='bg-orange-400 p-2 rounded-xl cursor-pointer'>Dashboard</button>
        </div>
    );
};

export default Banner;