import { Hero } from "../components/hero";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import { Link } from "react-router-dom";

export const Store = () => {
    return (
        <section className="m-0 p-0">

            {/* Hero Section */}
            <Hero />

            {/* Introduction Section */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 bg-white w-full px-5 md:px-16 py-12 md:py-20">

                <div className="w-full md:w-3/5">
                    <p className="text-[32px] md:text-[60px] font-bold leading-tight">
                        Sell to every buyer, everywhere
                    </p>
                </div>

                <div className="w-full md:w-2/5">
                    <p className="text-base md:text-[20px] font-medium leading-relaxed">
                        Sell online, in person, and around the world with the marketing tools,
                        social integrations, and sales channels you need to get your products in front of customers.
                    </p>
                </div>

            </div>

            {/* Bags Collection Image */}
            <div>
                <img src={image1} alt="Bags collection" />
            </div>

            {/* Customer Section */}
            <section>

                <div>
                    <p className="w-full border"></p>
                </div>

                <div className="text-center">
                    <p className="text-[60px] font-bold">
                        Meet our prospective customers
                    </p>
                </div>

                <div>
                    <img src={image2} alt="Our customers" />
                </div>

            </section>

            {/* Support Section */}
            <section className="py-16">

                <div className="text-center mb-8">
                    <p className="text-[#6D071A] font-semibold uppercase tracking-widest">
                        BasamboStore Support
                    </p>

                    <p className="font-bold text-[40px]">
                        The help you need when you need it
                    </p>
                </div>

                <section className="px-6 md:px-10 py-10 bg-gray-50">

                    <div className="max-w-7xl mx-auto">

                        <section className="grid grid-cols-1 md:grid-cols-2 gap-7">

                            {/* Blog */}
                            <div className="bg-white border border-gray-200 shadow-md hover:shadow-xl transition duration-300 rounded-xl min-h-[350px] p-8 md:p-10 flex flex-col items-start">

                                <div className="text-3xl mb-8 text-[#6D071A]">
                                    <i className="fa-regular fa-clone"></i>
                                </div>

                                <h2 className="font-bold text-3xl md:text-4xl text-black mb-10">
                                    Blog
                                </h2>

                                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-10">
                                    Get all the marketing and business strategy tips you need to help you run an online business.
                                </p>

                                <button className="bg-[#6D071A] text-white px-6 py-3 rounded-md hover:bg-red-700 transition mt-auto">
                                    Read
                                </button>

                            </div>

                            {/* Online Courses */}
                            <div className="bg-white border border-gray-200 shadow-md hover:shadow-xl transition duration-300 rounded-xl min-h-[350px] p-8 md:p-10 flex flex-col items-start">

                                <div className="text-3xl mb-8 text-[#6D071A]">
                                    <i className="fa-regular fa-clone"></i>
                                </div>

                                <h2 className="font-bold text-3xl md:text-4xl text-black mb-10">
                                    Online Courses
                                </h2>

                                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-10">
                                    Get all the marketing and business strategy tips you need to help you run an online business.
                                </p>

                                <button className="bg-[#6D071A] text-white px-6 py-3 rounded-md hover:bg-red-700 transition mt-auto">
                                    Learn
                                </button>

                            </div>

                            {/* Community */}
                            <div className="bg-white border border-gray-200 shadow-md hover:shadow-xl transition duration-300 rounded-xl min-h-[350px] p-8 md:p-10 flex flex-col items-start">

                                <div className="text-3xl mb-8 text-[#6D071A]">
                                    <i className="fa-regular fa-clone"></i>
                                </div>

                                <h2 className="font-bold text-3xl md:text-4xl text-black mb-10">
                                    Community
                                </h2>

                                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-10">
                                    Connect with other business owners, exchange ideas and discuss ways to grow your online business.
                                </p>

                                <button className="bg-[#6D071A] text-white px-6 py-3 rounded-md hover:bg-red-700 transition mt-auto">
                                    Discuss
                                </button>

                            </div>

                            {/* Courses */}
                            <div className="bg-white border border-gray-200 shadow-md hover:shadow-xl transition duration-300 rounded-xl min-h-[350px] p-8 md:p-10 flex flex-col items-start">

                                <div className="text-3xl mb-8 text-[#6D071A]">
                                    <i className="fa-regular fa-clone"></i>
                                </div>

                                <h2 className="font-bold text-3xl md:text-4xl text-black mb-10">
                                    Courses
                                </h2>

                                <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-10">
                                    Explore useful learning resources and develop the skills needed to manage and grow your business.
                                </p>

                                <button className="bg-[#6D071A] text-white px-6 py-3 rounded-md hover:bg-red-700 transition mt-auto">
                                    Learn
                                </button>

                            </div>

                        </section>

                    </div>

                </section>

            </section>

            {/* BasamboStore Brand Identity Section */}
            <section className="bg-[#6D071A] text-white text-center px-8 py-20 mt-16">

                <p className="uppercase tracking-[4px] text-sm text-red-200 mb-5">
                    More Than a Store
                </p>

                <h2 className="text-3xl md:text-5xl font-bold mb-7">
                    Built on Family. Driven by Ambition.
                </h2>

                <p className="max-w-2xl mx-auto text-gray-200 text-lg leading-8 mb-10">
                    BasamboStore carries a name that represents our family identity.
                    We are building a brand committed to making shopping convenient,
                    enjoyable and accessible.
                </p>

                <Link
                    to="/about"
                    className="inline-block bg-white text-[#6D071A] px-8 py-3 rounded-lg font-bold hover:bg-gray-200 transition"
                >
                    Discover Our Story
                </Link>

            </section>

        </section>
    );
};
