import React from 'react';

function Description({ text }) {
    return (
        <span className="text-gray-700 dark:text-gray-400 text-sm lg:text-lg font-inter">
            {text}
        </span>
    );
}

export default Description;