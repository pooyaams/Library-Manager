import React from 'react';

function Overview({children}) {
    return (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-10">
            {children}
        </section>
    );
}

export default Overview;