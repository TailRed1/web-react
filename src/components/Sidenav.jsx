import { NavLink } from "react-router";

export default function Sidenav() {
    return (
        <aside className="sidenav">
            <section className="sidebar">

                <h3 className="sidebar__title">
                    Меню
                </h3>

                <ul className="sidebar__list">
                    <li>
                        <NavLink to="/" end>
                            Головна
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/about">
                            Про нас
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/contacts">
                            Контакти
                        </NavLink>
                    </li>
                </ul>

            </section>
        </aside>
    );
}