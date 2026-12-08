import { Outlet, useLocation } from "react-router";

import Header from "../components/Header.jsx";
import Sidenav from "../components/Sidenav.jsx";
import Footer from "../components/Footer.jsx";

export default function RootLayout() {
    const location = useLocation();

    return (
        <div className="layout">

            <Header />

            <Sidenav />

            <main className="main">

                <Outlet />

                {location.state?.from === "contact-success" && (
                    <p className="form-success">
                        Ви щойно надіслали форму.
                        Дякуємо за повідомлення!
                    </p>
                )}

            </main>

            <Footer />

        </div>
    );
}