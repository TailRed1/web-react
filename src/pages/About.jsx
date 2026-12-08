import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchEmployees } from "../features/employees/employeesThunks.js";

import EmployeeCard from "../components/EmployeeCard.jsx";

export default function About() {
    const dispatch = useDispatch();

    const { items, status, error } = useSelector(
        (state) => state.employees
    );

    const [q, setQ] = useState("");

    useEffect(() => {
        if (status === "idle") {
            dispatch(fetchEmployees());
        }
    }, [status, dispatch]);

    const filteredEmployees = useMemo(() => {
        const data = Array.isArray(items) ? items : [];

        const query = q.trim().toLowerCase();

        if (!query) {
            return data;
        }

        return data.filter((employee) => {
            const name =
                employee.name?.toLowerCase() ?? "";

            const company =
                employee.company?.name?.toLowerCase() ?? "";

            return (
                name.includes(query) ||
                company.includes(query)
            );
        });
    }, [items, q]);

    const loading = status === "loading";
    const hasError = status === "failed";

    return (
        <section className="about">

            <h2>Наша команда</h2>

            <input
                type="search"
                value={q}
                onChange={(event) =>
                    setQ(event.target.value)
                }
                placeholder="Пошук за ім'ям або компанією"
            />

            {loading && (
                <p>Завантаження...</p>
            )}

            {hasError && (
                <p className="form-error">
                    Помилка: {error}
                </p>
            )}

            {status === "succeeded" &&
                filteredEmployees.length === 0 && (
                    <p>Нічого не знайдено</p>
                )}

            {status === "succeeded" &&
                filteredEmployees.length > 0 && (
                    <div className="employees">

                        {filteredEmployees.map((employee) => (
                            <EmployeeCard
                                key={employee.id}
                                employee={employee}
                            />
                        ))}

                    </div>
                )}

        </section>
    );
}