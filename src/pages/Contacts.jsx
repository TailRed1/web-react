import { useState } from "react";

import ContactFormBasic
    from "../sections/ContactFormBasic.jsx";

import ContactFormRHF
    from "../sections/ContactFormRHF.jsx";


export default function Contacts() {
    const [mode, setMode] =
        useState("basic");


    return (
        <section>

            <h2 className="main__title">
                Контакти
            </h2>


            <div
                style={{
                    display: "flex",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                }}
            >

                <button
                    type="button"
                    onClick={() =>
                        setMode("basic")
                    }
                    disabled={
                        mode === "basic"
                    }
                >
                    React FormData
                </button>


                <button
                    type="button"
                    onClick={() =>
                        setMode("rhf")
                    }
                    disabled={
                        mode === "rhf"
                    }
                >
                    RHF JSON
                </button>

            </div>


            {mode === "basic"
                ? <ContactFormBasic />
                : <ContactFormRHF />
            }

        </section>
    );
}