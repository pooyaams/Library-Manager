import React from 'react';

function TitleHeader({children}) {
    return (
        <div className="flex max-lg:flex-col max-lg:items-start justify-between items-center gap-4">
            {children}
        </div>
    );
}

export default TitleHeader;