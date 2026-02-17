import React from 'react';

function TitleHeader({children}) {
    return (
        <div className="flex flex-col gap-y-2">
            {children}
        </div>
    );
}

export default TitleHeader;