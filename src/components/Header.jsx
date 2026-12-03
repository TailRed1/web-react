import {
    useTheme,
} from "../context/ThemeContext.jsx";


export default function Header({
    onNavigate,
}) {
    const {
        theme,
        toggleTheme,
    } = useTheme();


    function handleNavigate(
        event,
        page
    ) {
        event.preventDefault();

        onNavigate(page);
    }


    return (
        <header className="header">

            <div className="header__top">

                <h1 className="header__title">
                    Лабораторна робота №11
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

                <a
                    href="#"
                    className="nav__link"
                    onClick={(event) =>
                        handleNavigate(
                            event,
                            "home"
                        )
                    }
                >
                    Головна
                </a>


                <a
                    href="#"
                    className="nav__link"
                    onClick={(event) =>
                        handleNavigate(
                            event,
                            "home"
                        )
                    }
                >
                    Новини
                </a>


                <a
                    href="#"
                    className="nav__link"
                    onClick={(event) =>
                        handleNavigate(
                            event,
                            "about"
                        )
                    }
                >
                    Про нас
                </a>


                <a
                    href="#"
                    className="nav__link"
                    onClick={(event) =>
                        handleNavigate(
                            event,
                            "contacts"
                        )
                    }
                >
                    Контакти
                </a>

            </nav>

        </header>
    );
}