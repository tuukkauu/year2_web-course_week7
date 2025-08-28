import React from 'react';

const Random = (props) => {
    const { min, max } = props;
    const randomValue = Math.random() * (max-min) + 1;


    return (
        <div style={{ border: '1px solid black', borderRadius: '10px', padding: '10px', margin: '10px', width: 'fit-content' }}>
            <p>Random value between {min} and {max} = {Math.floor(randomValue)} </p>
        </div>
    );
}

export default Random;