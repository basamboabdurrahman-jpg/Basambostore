import { useEffect, useState } from "react";
import { BiChevronLeft, BiChevronRight } from "react-icons/bi";

export const Pagination =  () =>{
    const [apiData, setApiData] = useState([]);
    const perPage = 10;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = Math.ceil(apiData.length / perPage);
    const offset = (currentPage - 1) * perPage;
    const fetchProduct = async () => {
        try {
            const res = await fetch(`https://fakestoreapi.com/products`);
            const data = await res.json();
            setApiData(data);
            console.log(data);
        } catch (error) {
            console.error('Error fetching API data:', error);
        }
    };
    useEffect(() => {
        fetchProduct(); // Fetch the first page on component mount
    }, []);
    return(
        <div>
    
            {
                apiData.filter((item, index) => index >= offset && index < offset + perPage).map((item) => (
                    <div key={item.id}>
                        <h2>{item.title}</h2>   
                    </div>
                ))
            }

<div className="flex justify-center items-center gap-4 mt-4">
     <button onClick={() => { (currentPage > 1) ? setCurrentPage(currentPage - 1) : null;}} className=""><BiChevronLeft size={24}/></button>
    <p className='text-center'> {currentPage} of {totalPages}</p>
    <button onClick={() =>{(currentPage < totalPages) ? setCurrentPage(currentPage + 1) : null;}} className="btn btn-primary"><BiChevronRight size={24}/></button>

</div>
</div>
    )
}