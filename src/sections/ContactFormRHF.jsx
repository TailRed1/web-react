import { useState } from "react";
import { useForm } from "react-hook-form";


export default function ContactFormRHF() {
    const [status, setStatus] =
        useState("idle");

    const [error, setError] =
        useState("");


    const endpoint =
        "https://jsonplaceholder.typicode.com/posts";


    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        },
        reset,
    } = useForm({
        defaultValues: {
            name: "",
            email: "",
            message: "",
        },

        mode: "onSubmit",
    });


    async function onValid(data) {
        setStatus("loading");
        setError("");

        try {
            const response =
                await fetch(endpoint, {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body:
                        JSON.stringify(data),
                });


            if (!response.ok) {
                const errorJson =
                    await response
                        .json()
                        .catch(() => ({}));

                throw new Error(
                    errorJson?.message ||
                    `HTTP ${response.status}`
                );
            }


            const json =
                await response.json();


            console.log(
                "JSONPlaceholder:",
                json
            );


            setStatus("success");

            reset();

        } catch (err) {

            setError(
                err.message ||
                "Network error"
            );

            setStatus("error");
        }
    }


    function onInvalid(formErrors) {
        console.warn(
            "Form errors:",
            formErrors
        );
    }


    return (
        <form
            className="contact-form"
            onSubmit={
                handleSubmit(
                    onValid,
                    onInvalid
                )
            }
            noValidate
        >

            <div className="contact-form__item">

                <label
                    htmlFor="rhf-name"
                    className="contact-form__label"
                >
                    ПІБ
                </label>

                <input
                    id="rhf-name"
                    className="contact-form__input"
                    placeholder="Ваше ПІБ"

                    {...register(
                        "name",
                        {
                            required:
                                "Вкажіть ПІБ",

                            minLength: {
                                value: 2,
                                message:
                                    "Мінімум 2 символи",
                            },
                        }
                    )}
                />

                <small className="form-error">
                    {errors.name?.message}
                </small>

            </div>


            <div className="contact-form__item">

                <label
                    htmlFor="rhf-email"
                    className="contact-form__label"
                >
                    Email
                </label>

                <input
                    id="rhf-email"
                    type="email"
                    className="contact-form__input"
                    placeholder="you@example.com"

                    {...register(
                        "email",
                        {
                            required:
                                "Email обов'язковий",

                            pattern: {
                                value:
                                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/,

                                message:
                                    "Некоректний email",
                            },
                        }
                    )}
                />

                <small className="form-error">
                    {errors.email?.message}
                </small>

            </div>


            <div className="contact-form__item">

                <label
                    htmlFor="rhf-msg"
                    className="contact-form__label"
                >
                    Повідомлення
                </label>

                <textarea
                    id="rhf-msg"
                    className="contact-form__textarea"
                    placeholder="Ваше повідомлення"

                    {...register(
                        "message",
                        {
                            required:
                                "Вкажіть повідомлення",

                            minLength: {
                                value: 10,
                                message:
                                    "Щонайменше 10 символів",
                            },
                        }
                    )}
                />

                <small className="form-error">
                    {errors.message?.message}
                </small>

            </div>


            <button
                type="submit"
                disabled={
                    isSubmitting ||
                    status === "loading"
                }
            >
                Надіслати (JSON)
            </button>


            {(isSubmitting ||
                status === "loading") && (
                <p>
                    Надсилання...
                </p>
            )}


            {status === "error" && (
                <p className="form-error">
                    Помилка: {error}
                </p>
            )}


            {status === "success" && (
                <p className="form-success">
                    Відправлено!
                    Перевір відповідь
                    у консолі.
                </p>
            )}

        </form>
    );
}