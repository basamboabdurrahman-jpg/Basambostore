import { Link } from "react-router-dom"

export const Hero = () => {
    return (
        <section className="m-0 p-0">

            <div className="bg-[#6D071A] w-full min-h-[600px] text-white px-10 py-16 text-center justify-around pt-40">

                <p className="text-[50px] ">
                    Welcome to BasamboStore
                </p>

                <p className="text-[25px] pt-8">
                    Home of the best products, where you can discover some of the best things.
                </p>
                <button className="w-40 h-15 rounded-[10px] border bg-white text-black hover:bg-red-500 mt-8">
                    <Link to="/about">Learn More</Link>
                </button>
            </div>

        </section>
    )
}