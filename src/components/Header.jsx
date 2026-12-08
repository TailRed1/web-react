import { NavLink } from "react-router";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Header() {
    const { theme, toggleTheme } = useTheme();

    function getNavLinkClass({ isActive, isPending }) {
        let classes = "nav__link";

        if (isActive) {
            classes += " nav__link--active";
        }

        if (isPending) {
            classes += " nav__link--pending";
        }

        return classes;
    }

    return (
        <header className="header">

            <div className="header__top">

                <h1 className="header__title">
                    Лабораторна робота №12
                </h1>

                <button
                    type="button"
                    onClick={toggleTheme}
                >
                    {theme === "light"
                        ? "Темна тема"
                        : "Світла тема"}
                </button>

            </div>

            <nav className="nav">

                <NavLink
                    to="/"
                    end
                    className={getNavLinkClass}
                >
                    Головна
                </NavLink>

                <NavLink
                    to="/about"
                    className={getNavLinkClass}
                >
                    Про нас
                </NavLink>

                <NavLink
                    to="/contacts"
                    className={getNavLinkClass}
                >
                    Контакти
                </NavLink>

            </nav>

        </header>
    );
}