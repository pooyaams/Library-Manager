import React, {createContext, useEffect, useLayoutEffect, useState} from 'react';

const ThemeContext = createContext();

const getLastTheme = () => {
    return localStorage.getItem('theme') || "light";
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(getLastTheme());

    const toggleTheme = () => {
        const newTheme = (theme === "light" ? "dark" : "light");
        localStorage.setItem('theme', newTheme);
        setTheme(newTheme);
    }

    useLayoutEffect(() => {
        document.documentElement.className = theme;
    }, [theme]);

    return (
        <ThemeContext value={{theme, toggleTheme}}>
            {children}
        </ThemeContext>
    );
}

export default ThemeContext;