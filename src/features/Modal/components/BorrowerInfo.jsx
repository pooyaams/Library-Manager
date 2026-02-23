import React from 'react';

function BorrowerInfo({info}) {
    return (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-3">Borrowing
                Details</p>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Borrower</p>
                    <p className="font-medium text-slate-700 dark:text-slate-300">{info.name}</p>
                </div>
                <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Due Date</p>
                    <p className="font-medium text-slate-700 dark:text-slate-300">{info.returnDate}</p>
                </div>
            </div>
        </div>
    );
}

export default BorrowerInfo;