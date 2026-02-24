import React, { useState } from 'react';
import { FaTimes } from "react-icons/fa";
import Badge from "../../components/commen/badge.jsx";
import BorrowForm from "./components/BorrowForm.jsx";
import BorrowerInfo from "./components/BorrowerInfo.jsx";
import BorrowBtn from "./components/BorrowBtn.jsx";
import ReturnBtn from "./components/ReturnBtn.jsx";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { borrowBook, deleteBook, returnBook } from "../../services/api.js";
import Swal from "sweetalert2";

function Modal({ data, closeModal }) {
    const [borrowerInfo, setBorrowerInfo] = useState({ name: "", returnDate: "" });

    const queryClient = useQueryClient();

    const borrowBookApi = useMutation({
        mutationFn: borrowBook,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["books"] });
            queryClient.invalidateQueries({ queryKey: ["statistics"] });
            queryClient.invalidateQueries({ queryKey: ["recentBooks"] });
            queryClient.invalidateQueries({ queryKey: ["books", { search: "", status: "Borrowed" }] });

            toast.success("Successfully borrowed.");
            closeModal();
        },
        onError: () => {
            toast.error("Failed to borrow book.")
        }
    });

    const returnBookApi = useMutation({
        mutationFn: returnBook,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["books"] });
            queryClient.invalidateQueries({ queryKey: ["statistics"] });
            queryClient.invalidateQueries({ queryKey: ["recentBooks"] });
            queryClient.invalidateQueries({ queryKey: ["books", { search: "", status: "Borrowed" }] });


            toast.success("book successfully returned.");
            closeModal();
        },
        onError: () => {
            toast.error("Failed to return book.")
        }
    });

    const deleteBookApi = useMutation({
        mutationFn: deleteBook,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["books"] });
            queryClient.invalidateQueries({ queryKey: ["statistics"] });
            queryClient.invalidateQueries({ queryKey: ["recentBooks"] });
            queryClient.invalidateQueries({ queryKey: ["books", { search: "", status: "Borrowed" }] });


            toast.success("book successfully deleted.");
            closeModal();
        },
        onError: () => {
            toast.error("Failed to delete book.")
        }
    });

    const borrowBookHandler = () => {
        if (borrowerInfo.name !== "" && borrowerInfo.returnDate !== "") {
            const returnDate = new Date(borrowerInfo.returnDate);
            const today = new Date();
            
            if (returnDate.getDate() < today.getDate()) {
                toast.error("return date can not be in the past.");
            } else {
                borrowBookApi.mutate({id: data.id, borrowerInfo});
            }
        } else {
            toast.error("Please fill all fields.");
        }
    }

    const deleteHandler = () => {
        Swal.fire({
            html: `
                <div class="flex justify-start flex-col items-start">
                    <h3 class="text-xl font-inter-bold text-slate-800 dark:text-white mb-2">Delete Book?</h3>
                    <p class="text-slate-500 dark:text-slate-400 mb-6">This action cannot be undone.</p>
                </div>
            `,
            showCancelButton: true,
            cancelButtonText: "Cancel",
            confirmButtonText: "Delete",
            customClass: {
                popup: "!bg-white dark:!bg-slate-800 !rounded-2xl !py-3",
                confirmButton: "!py-3 !px-20 max-sm:!px-8 !bg-red-600 !hover:bg-red-700 !text-white !font-inter-medium !rounded-xl",
                cancelButton: "!py-2.5 !px-20 max-sm:!px-8 !bg-transparent !border !border-slate-200 !dark:border-slate-600 !text-slate-500  !hover:bg-slate-100 !dark:hover:bg-slate-700 !font-inter-medium !rounded-xl"
            }

        }).then((result) => {
            if (result.isConfirmed) {
                deleteBookApi.mutate(data.id)
            }
        })
    }

    if (!data) return;

    return (
        <div id="book-modal" className="fixed inset-0 z-50">
            <div onClick={closeModal} className="absolute inset-0 bg-black/50" id="modal-backdrop"></div>
            <div
                className="absolute inset-4 lg:inset-auto lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-lg bg-white dark:bg-slate-800 rounded-2xl overflow-hidden flex flex-col max-h-full lg:max-h-[90vh]">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">Book Details</h3>
                    <button onClick={closeModal} id="close-modal" className="cursor-pointer p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg">
                        <FaTimes className={"text-slate-800 dark:text-white"} />
                    </button>
                </div>
                <div id="modal-content" className="p-6 overflow-auto flex-1">
                    <div className="flex gap-4 mb-6">
                        <img src={data.cover} alt={data.title} className="w-20 h-28 rounded-xl flex items-center justify-center text-white text-3xl font-bold shrink-0" />

                        <div>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{data.title}</h3>
                            <p className="text-slate-500 dark:text-slate-400">{data.author}</p>
                            <div className="inline-block mt-2">
                                <Badge type={data.status} />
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
                            data.status === "Available" ? <BorrowForm borrowerInfo={borrowerInfo} setBorrowerInfo={setBorrowerInfo} /> : <BorrowerInfo info={data.borrowerDetails} />
                        }

                    </div>

                </div>
                <div id="modal-actions" className="p-6 border-t border-slate-200 dark:border-slate-700 flex gap-3">
                    {
                        data.status === "Available" ? <BorrowBtn onClick={borrowBookHandler} /> : <ReturnBtn onClick={() => returnBookApi.mutate(data.id)} />
                    }
                    <button onClick={deleteHandler}
                        className="cursor-pointer px-4 py-2.5 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium rounded-xl transition-colors">Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;