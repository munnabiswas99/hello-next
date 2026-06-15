import React from 'react';

const Title = ({children}) => {
    return (
        <div className='text-4xl font-bold bg-linear-50 from-sky-100 to-sky-300 p-3 text-black rounded-2xl'>
            {children}
        </div>
    );
};

export default Title;