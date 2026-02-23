import React from 'react';

function BorrowBtn({onClick}) {
    return (
        <button onClick={onClick}
                className="flex-1 cursor-pointer px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors">Lend
            Book</button>
    );
}

export default BorrowBtn;