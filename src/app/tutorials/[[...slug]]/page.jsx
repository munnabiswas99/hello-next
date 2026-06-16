import Title from '@/components/Title';
import React from 'react';

const TotorialsDetails = async ({params}) => {
    const {slug} = await params;
    const [technology, topic] = slug || [];
    console.log(technology);
    return (
        <div>
            <Title>Tutorial Details Page</Title>
            <h1>Technology: {technology}</h1>
            <h1>Topic: {topic}</h1>
        </div>
    );
};

export default TotorialsDetails;