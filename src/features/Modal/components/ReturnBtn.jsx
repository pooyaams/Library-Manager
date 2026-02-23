import React from 'react';

function ReturnBtn({onClick}) {
    return (
        <button onClick={onClick}
                className="flex-1 cursor-pointer px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors">Mark
            as Returned
        </button>
    );
}

export default ReturnBtn;