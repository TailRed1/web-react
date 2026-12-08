import { Link, useLocation } from "react-router";

export default function NotFound() {
    const location = useLocation();

    return (
        <section className="not-found">

            <h2>Сторінку не знайдено (404)</h2>

            <p>
                На жаль, сторінка за адресою{" "}
                <code>{location.pathname}</code>
                {" "}не існує.
            </p>

            <p>
                Перевірте правильність URL або
                поверніться на головну сторінку.
            </p>

            <Link to="/" className="not-found__button" replace>
                На головну
            </Link>

        </section>
    );
}