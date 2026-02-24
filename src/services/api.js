import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 8000,
});

const getBooks = async ({pageParam = 1, queryKey}) => {

    const [_key, filter] = queryKey;

    const page = pageParam ?? filter.page ?? 1;
    const sort = filter?.sort ?? "-createdAt"

    const params = {_page: page, _sort: sort, _per_page: 8};

    if (filter?.status) params["status:eq"] = filter.status;
    if (filter?.genre) params["genre:eq"] = filter.genre;
    if (filter?.search) params["title:in"] = filter.search;

    const {data} = await api.get(`/books`, {params});
    return data;
}

const getAllBooks = async () => {
    const {data} = await api.get(`/books`);
    return data;
}

const createBook = async (book) => {
    return await api.post("/books", book);
}

const borrowBook = async (data) => {
    const bookNewInfo = {
        borrowerDetails: data.borrowerInfo,
        status: "Borrowed"
    }

    console.log(bookNewInfo);
    

    return await api.patch(`/books/${data.id}`, bookNewInfo);
}

const returnBook = async (id) => {
        return await api.patch(`/books/${id}`, {status: "Available", borrowerDetails: {}});
} 

const deleteBook = async (id) => {
    return await api.delete(`/books/${id}`);
}

export {getBooks, getAllBooks, createBook, borrowBook, returnBook, deleteBook};