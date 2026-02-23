import * as z from 'zod';

export const bookSchema = z.object({
    title: z.string()
        .min(1, "Title is required")
        .min(3, "Title must be at least 3 characters"),

    author: z.string()
        .min(1, "Author name is required")
        .min(3, "Author name must be at least 3 characters"),

    publishDate: z
        .string()
        .min(1, "Published date is required")
        .refine((date) => {
            const parsed = new Date(date);
            const today = new Date();
            return parsed <= today;
        }, "Publish date cannot be in the future"),

    isbn: z.string()
        .min(1, "ISBN is required")
        .regex(/^(?=(?:\D*\d){10}(?:(?:\D*\d){3})?$)[\d-]+$/, "Invalid ISBN format"),

    category: z.string()
        .min(1, "Please select a category"),

    cover: z.string()
        .min(1, "Cover link is required")
        .url("Please enter a valid URL")
});