import {
    useMemo,
    useState,
} from "react";

import {
    useFetchEmployees,
} from "../hooks/useFetchEmployees.js";

import EmployeeCard
    from "../components/EmployeeCard.jsx";


const ENDPOINT =
    "https://jsonplaceholder.typicode.com/users";


export default function About() {
    const {
        data,
        loading,
        error,
    } = useFetchEmployees(ENDPOINT);

    const [q, setQ] =
        useState("");


    const filteredEmployees =
        useMemo(() => {

            if (!q.trim()) {
                return data;
            }

            const query =
                q.toLowerCase();

            return data.filter(
                (employee) => {

                    const name =
                        employee.name
                            ?.toLowerCase() ??
                        "";

                    const company =
                        employee.company
                            ?.name
                            ?.toLowerCase() ??
                        "";

                    return (
                        name.includes(query) ||
                        company.includes(query)
                    );
                }
            );

        }, [data, q]);


    if (loading) {
        return (
            <p>
                Завантаження...
            </p>
        );
    }


    if (error) {
        return (
            <p>
                Помилка:
                {" "}
                {error.message}
            </p>
        );
    }


    return (
        <section className="about">

            <h2>
                Наша команда
            </h2>

            <input
                type="search"
                value={q}
                onChange={(event) =>
                    setQ(
                        event.target.value
                    )
                }
                placeholder="Пошук за ім'ям або компанією"
            />


            {filteredEmployees.length === 0 ? (

                <p>
                    Нічого не знайдено
                </p>

            ) : (

                <div className="employees">

                    {filteredEmployees.map(
                        (employee) => (
                            <EmployeeCard
                                key={employee.id}
                                employee={
                                    employee
                                }
                            />
                        )
                    )}

                </div>

            )}

        </section>
    );
}