import React from 'react';

function BorrowForm({borrowerInfo, setBorrowerInfo}) {

    const dispatch = (field, value) => {

        setBorrowerInfo({
            ...borrowerInfo,
            [field]: value,
        })
    }

    return (
        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Lend this book</p>
            <div className="space-y-3">
                <input value={borrowerInfo.name} onInput={(e) => dispatch("name", e.target.value)} type="text" id="borrower-name" placeholder="Borrower's name"
                       className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"/>
                <input value={borrowerInfo.dueDate} onInput={(e) => dispatch("returnDate", e.target.value)} type="date" id="due-date"
                       className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent"/>
            </div>
        </div>
    );
}

export default BorrowForm;