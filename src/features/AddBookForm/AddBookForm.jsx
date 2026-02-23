import React from 'react';
import CategorySelect from "../../components/commen/CategorySelect.jsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {bookSchema} from "../../validators/newBookSchema.js";
import FormError from "./components/FormError.jsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createBook} from "../../services/api.js";
import toast from "react-hot-toast";

function AddBookForm() {
    const queryClient = useQueryClient();

    const {
        register,
        reset,
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm({
        resolver: zodResolver(bookSchema),
    });

    const mutation = useMutation({
        mutationFn: createBook,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["books"]});
            queryClient.invalidateQueries({queryKey: ["statistics"]});
            queryClient.invalidateQueries({queryKey: ["recentBooks"]});

            reset();
        }
    });

    const onSubmit = (book) => {
        const newBookData = {
            ...book,
            createdAt: new Date().toISOString(),
            status: "Available"
        }

        toast.promise(mutation.mutateAsync(newBookData), {
            loading: "Adding book...",
            error: "Failed to add book.",
            success: "Book added successfully.",
        });
    }

    return (
        <form id="add-book-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="sm:col-span-1">
                    <label htmlFor="book-title"
                           className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Book
                        Title *
                    </label>
                    <input type="text" id="book-title"
                           className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                           placeholder="Enter book title"
                           {...register("title")}
                    />
                    <FormError message={errors.title?.message}/>
                </div>
                <div className="sm:col-span-1">
                    <label htmlFor="book-author"
                           className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        Author *
                    </label>
                    <input type="text" id="book-author"
                           className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                           placeholder="Enter author name"
                           {...register("author")}
                    />
                    <FormError message={errors.author?.message}/>
                </div>
                <div>
                    <label htmlFor="book-isbn"
                           className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">ISBN *</label>
                    <input type="text" id="book-isbn"
                           className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                           placeholder="978-0-000-00000-0"
                           {...register("isbn")}
                    />
                    <FormError message={errors.isbn?.message}/>
                </div>
                <div>
                    <label htmlFor="book-cover"
                           className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Cover
                        Url *</label>
                    <input type="text" id="book-cover"
                           className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                           placeholder="https://"
                           {...register("cover")}
                    />
                    <FormError message={errors.cover?.message}/>
                </div>
                <div>
                    <label htmlFor="book-category"
                           className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Category
                        *</label>
                    <CategorySelect register={register("genre")}/>
                    <FormError message={errors.category?.message}/>
                </div>
                <div>
                    <label htmlFor="book-publishDate"
                           className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Publish Date
                        *</label>
                    <input type="date" id="book-publishDate"
                           className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-0"
                           {...register("publishDate")}
                    />
                    <FormError message={errors.publishDate?.message}/>
                </div>
            </div>
            <div className="flex gap-4">
                <button disabled={isSubmitting} type="submit" id="submit-btn"
                        className="flex-1 sm:flex-none cursor-pointer px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors">
                    <span id="submit-text">Add Book</span>
                </button>
                <button type="button"
                        onClick={() => reset()}
                        disabled={isSubmitting}
                        className="cursor-pointer px-6 py-3 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 font-medium rounded-xl transition-colors"> Reset
                </button>
            </div>
        </form>
    );
}

export default AddBookForm;