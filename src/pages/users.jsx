import { useEffect, useState } from "react";
import { UsersCard } from "../components/usersCard";

export const Users = () => {

    const [apiData, setApiData] = useState([]);

    const usersApiUrl = "https://fakestoreapi.com/users";

    const fetchData = async () => {
        try {
            const res = await fetch(usersApiUrl);

            if (!res.ok) {
                throw new Error("Error fetching data");
            }

            const data = await res.json();

            console.log(data);

            setApiData(data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (

        <div className="min-h-screen bg-gray-100 pt-24 px-6 pb-6">

            <h1 className="text-2xl font-bold text-center mb-6">
                Our Users
            </h1>

            <div className=" gap-5">

                {
                    apiData?.map((item) => (
                        <UsersCard
                            key={item?.id}
                            id={item?.id}
                            username={item?.name?.firstname}
                            email={item?.email}
                            phone={item?.phone}
                            city={item?.address.city}
                            street={item?.address.street}
                        />
                    ))
                }

            </div>

        </div>


    );
};