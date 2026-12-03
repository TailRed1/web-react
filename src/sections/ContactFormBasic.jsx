import { useState } from "react";

export default function ContactFormBasic() {
    const [status, setStatus] =
        useState("idle");

    const [error, setError] =
        useState("");


    const endpoint = "/echo/post";


    async function onSubmit(event) {
        event.preventDefault();

        setStatus("loading");
        setError("");

        const formData =
            new FormData(event.target);

        try {
            const response =
                await fetch(endpoint, {
                    method: "POST",
                    body: formData,
                });


            if (!response.ok) {
                throw new Error(
                    `HTTP error: ${response.status}`
                );
            }


            const json =
                await response.json();

            console.log(
                "FormData response:",
                json
            );

            setStatus("success");

            event.target.reset();

        } catch (err) {

            setError(
                err.message ||
                "Network error"
            );

            setStatus("error");
        }
    }


    return (
        <form
            className="contact-form"
            onSubmit={onSubmit}
        >

            <div className="contact-form__item">

                <label htmlFor="basic-name">
                    ПІБ
                </label>

                <input
                    id="basic-name"
                    name="name"
                    type="text"
                    placeholder="Ваше ПІБ"
                    required
                />

            </div>


            <div className="contact-form__item">

                <label htmlFor="basic-email">
                    Email
                </label>

                <input
                    id="basic-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    required
                />

            </div>


            <div className="contact-form__item">

                <label htmlFor="basic-message">
                    Повідомлення
                </label>

                <textarea
                    id="basic-message"
                    name="message"
                    placeholder="Ваше повідомлення"
                    required
                />

            </div>


            <button
                type="submit"
                disabled={
                    status === "loading"
                }
            >
                {status === "loading"
                    ? "Надсилання..."
                    : "Надіслати (FormData)"}
            </button>


            {status === "success" && (
                <p className="form-success">
                    Відправлено!
                    Перевір відповідь
                    у консолі.
                </p>
            )}


            {status === "error" && (
                <p className="form-error">
                    Помилка: {error}
                </p>
            )}

        </form>
    );
}