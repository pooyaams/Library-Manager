import {RouterProvider} from "react-router";
import {router} from "./app/routes.jsx";
import {ThemeProvider} from "./context/ThemeContext.jsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {getBooks} from "./services/api.js";
import useStatistics from "./hooks/useStatistics.jsx";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";

const client = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 30000
        }
    }
});

function App() {
    return (
        <QueryClientProvider client={client}>
            <ThemeProvider>
                <RouterProvider router={router}/>
            </ThemeProvider>
            <ReactQueryDevtools/>
        </QueryClientProvider>

    )
}

export default App
