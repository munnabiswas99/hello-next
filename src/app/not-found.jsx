import Link from 'next/link';
import React from 'react';

const Notfound = () => {
    return (
        <div className='flex flex-col justify-center items-center min-h-screen gap-10'>
            <h1>404 | Page Not Found</h1>
            <Link className='p-2 rounded bg-blue-500' href={"/"}>Go to Home</Link>
        </div>
    );
};

export default Notfound;