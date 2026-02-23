import React from 'react';
import {FaTimes} from "react-icons/fa";
import Badge from "../../components/commen/badge.jsx";
import BorrowForm from "./components/BorrowForm.jsx";
import BorrowerInfo from "./components/BorrowerInfo.jsx";
import BorrowBtn from "./components/BorrowBtn.jsx";
import ReturnBtn from "./components/ReturnBtn.jsx";

function Modal({data, closeModal}) {

    if (!data) return;

    return (
        <div id="book-modal" className="fixed inset-0 z-50">
            <div onClick={closeModal} className="absolute inset-0 bg-black/50" id="modal-backdrop"></div>
            <div
                className="absolute inset-4 lg:inset-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-lg bg-white dark:bg-slate-800 rounded-2xl overflow-hidden flex flex-col max-h-full lg:max-h-[90vh]">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">Book Details</h3>
                    <button onClick={closeModal} id="close-modal" className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                        <FaTimes className={"text-slate-800 dark:text-white"}/>
                    </button>
                </div>
                <div id="modal-content" className="p-6 overflow-auto flex-1">
                    <div className="flex gap-4 mb-6">
                        <img src={data.cover} alt={data.title} className="w-20 h-28 rounded-xl flex items-center justify-center text-white text-3xl font-bold shrink-0"/>

                        <div>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{data.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400">{data.author}</p>
                            <div className="inline-block mt-2">
                                <Badge type={data.status}/>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-1">Category</p>
                                <p className="font-medium text-slate-700 dark:text-slate-300">{data.genre}</p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-1">ISBN</p>
                                <p className="font-medium text-slate-700 dark:text-slate-300">{data.isbn}</p>
                            </div>
                        </div>

                        {
                            data.status === "Available" ? <BorrowForm/> : <BorrowerInfo info={data.borrowerDetails}/>
                        }

                    </div>

                </div>
                <div id="modal-actions" className="p-6 border-t border-slate-200 dark:border-slate-700 flex gap-3">
                    {
                        data.status === "Available" ? <BorrowBtn/> : <ReturnBtn/>
                    }
                    <button onClick=""
                            className="cursor-pointer px-4 py-2.5 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium rounded-xl transition-colors">Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;