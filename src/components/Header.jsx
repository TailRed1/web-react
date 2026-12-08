import { useEffect } from "react";
import { NavLink } from "react-router";
import { useSelector, useDispatch } from "react-redux";

import { toggleTheme } from "../features/theme/themeSlice.js";

export default function Header() {
    const mode = useSelector((state) => state.theme.mode);

    const dispatch = useDispatch();

    useEffect(() => {
        document.documentElement.dataset.theme = mode;
    }, [mode]);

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
                    Лабораторна робота №13
                </h1>

                <button
                    type="button"
                    onClick={() => dispatch(toggleTheme())}
                >
                    {mode === "light"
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