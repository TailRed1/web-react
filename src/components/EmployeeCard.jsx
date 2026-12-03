export default function EmployeeCard({ employee }) {
    return (
        <article className="employee-card">

            <img
                className="employee-card__image"
                src={`https://i.pravatar.cc/300?img=${employee.id}`}
                alt={employee.name}
            />

            <div className="employee-card__body">

                <h3 className="employee-card__name">
                    {employee.name}
                </h3>

                <p className="employee-card__company">
                    {employee.company?.name}
                </p>

                <p className="employee-card__email">
                    {employee.email}
                </p>

                <p className="employee-card__phone">
                    {employee.phone}
                </p>

            </div>

        </article>
    );
}