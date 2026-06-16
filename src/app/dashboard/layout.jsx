import Link from 'next/link';
import React from 'react';

const layout = ({children}) => {
    return (
        <div className='grid grid-cols-12 min-h-screen gap-10'>
            <div className='col-span-2'>
                <h2>Navigation</h2>
                <div className='flex flex-col gap-5 mt-10 text-black text-center'>
                    <Link className='p-2 w-full bg-gray-400 rounded' href={'/dashboard/add-story'}>Add Story</Link>
                    <Link className='p-2 w-full bg-gray-400 rounded' href={'/dashboard/my-profile'}>My Profile</Link>
                    <Link className='p-2 w-full bg-gray-400 rounded' href={'/dashboard/settings'}>Settings</Link>
                </div>
            </div>
            <div className='col-span-9'>{children}</div>
        </div>
    );
};

export default layout;