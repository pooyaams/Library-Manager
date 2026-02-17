import {RouterProvider} from "react-router";
import {router} from "./app/routes.jsx";
import {ThemeProvider} from "./context/ThemeContext.jsx";

function App() {

  return (
      <ThemeProvider>
          <RouterProvider router={router} />
      </ThemeProvider>
  )
}

export default App
