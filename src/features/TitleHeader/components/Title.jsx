import React from 'react';

function Title({title}) {
    return (
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-inter-semibold text-gray-900 dark:text-white">
            {title}
        </h2>
    );
}

export default Title;