import {useQuery} from "@tanstack/react-query";
import {getAllBooks} from "../services/api.js";

function UseStatistics() {

    const {data: books, isSuccess} = useQuery({
        queryKey: ["statistics"],
        queryFn: getAllBooks,
    });

    let totalCount = -1, availableCount = -1, borrowedCount = -1;

    if (isSuccess) {
        const availableBooks = books.filter(book => book.status === 'Available');

        totalCount = books.length;
        availableCount = availableBooks.length;
        borrowedCount = totalCount - availableCount;
    }

    return {totalCount, availableCount, borrowedCount};

}

export default UseStatistics;