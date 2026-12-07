export const UsersCard = ({ id, username, email, phone , city, street}) => {
    return (
        <section>
        <div className="bg-white p-5 rounded-lg shadow-md border">

            <h2 className="text-xl font-bold text-blue-600 mb-5 capitalize">
                {username}
            </h2>

            <p className="text-gray-600 mb-2">
                ID: {id}
            </p>

            <p className="text-gray-600">
                Email: {email}
            </p>
            <p className="text-gray-600">
                Phone:{phone}
            </p>
            <p className="text-gray-600">
                City:{city}
            </p>
            <p className="text-gray-600">
                Street:{street}
            </p>

        </div>
        </section>
    )
}