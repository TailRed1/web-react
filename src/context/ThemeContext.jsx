import {
    createContext,
    useContext,
    useMemo,
    useState,
} from "react";


const ThemeContext = createContext(null);


export function ThemeProvider({
    children,
    initial = "light",
}) {
    const [theme, setTheme] =
        useState(initial);


    function toggleTheme() {
        setTheme((current) =>
            current === "light"
                ? "dark"
                : "light"
        );
    }


    const value = useMemo(
        () => ({
            theme,
            toggleTheme,
        }),
        [theme]
    );


    return (
        <ThemeContext.Provider value={value}>
            <div
                className="app-theme-root"
                data-theme={theme}
            >
                {children}
            </div>
        </ThemeContext.Provider>
    );
}


export function useTheme() {
    const context =
        useContext(ThemeContext);

    if (!context) {
        throw new Error(
            "useTheme must be used inside ThemeProvider"
        );
    }

    return context;
}