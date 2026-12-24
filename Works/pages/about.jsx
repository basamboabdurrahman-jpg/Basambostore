export const About = () => {
    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="bg-[#6D071A] text-white px-8 py-24 text-center">
                <p className="uppercase tracking-[5px] text-sm mb-5 text-red-200">
                    Get to Know Us
                </p>

                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    About BasamboStore
                </h1>

                <p className="max-w-3xl mx-auto text-lg md:text-xl leading-relaxed text-gray-100">
                    More than a store. A family identity built on ambition,
                    purpose and the desire to make shopping better.
                </p>
            </section>


            {/* Our Story */}
            <section className="px-8 md:px-20 py-20">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

                    <div>
                        <p className="text-[#6D071A] font-semibold uppercase tracking-widest mb-4">
                            Our Story
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold text-black mb-7">
                            A Name With a Story. A Brand With a Purpose.
                        </h2>

                        <p className="text-gray-700 leading-8 text-lg mb-5">
                            BasamboStore was inspired by something deeply
                            meaningful: our family name, Basambo. What began
                            as a name that represents family identity has
                            become the foundation of a business built with
                            ambition and purpose.
                        </p>

                        <p className="text-gray-700 leading-8 text-lg">
                            We believe a business should stand for more than
                            the products it sells. It should represent trust,
                            commitment and the value of creating something
                            meaningful. That belief is at the heart of
                            everything we want BasamboStore to become.
                        </p>
                    </div>

                    <div className="bg-gray-100 rounded-2xl p-10 min-h-[350px] flex flex-col justify-center items-center text-center shadow-inner">
                        <h2 className="text-5xl md:text-6xl font-bold text-[#6D071A]">
                            BASAMBO
                        </h2>

                        <div className="w-20 h-1 bg-red-600 my-6"></div>

                        <p className="text-xl font-medium text-gray-700">
                            More Than a Name.
                            <br />
                            A Family Identity.
                        </p>
                    </div>

                </div>
            </section>


            {/* Mission and Vision */}
            <section className="bg-gray-50 px-8 md:px-20 py-20">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-14">
                        <p className="text-[#6D071A] font-semibold uppercase tracking-widest mb-3">
                            What Drives Us
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold">
                            Our Mission & Vision
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">

                        <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-[#6D071A]">
                            <h3 className="text-3xl font-bold mb-6 text-[#6D071A]">
                                Our Mission
                            </h3>

                            <p className="text-gray-700 text-lg leading-8">
                                To provide customers with a convenient and
                                enjoyable shopping experience by bringing
                                together a variety of products, accessible
                                choices and reliable service in one place.
                            </p>
                        </div>

                        <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600">
                            <h3 className="text-3xl font-bold mb-6 text-red-600">
                                Our Vision
                            </h3>

                            <p className="text-gray-700 text-lg leading-8">
                                To grow into a trusted and recognised
                                shopping destination, known for quality,
                                customer satisfaction and a commitment to
                                making everyday shopping easier.
                            </p>
                        </div>

                    </div>
                </div>
            </section>


            {/* Our Values */}
            <section className="px-8 md:px-20 py-20">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-14">
                        <p className="text-[#6D071A] font-semibold uppercase tracking-widest mb-3">
                            What We Believe In
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold">
                            Our Core Values
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">

                        {[
                            {
                                title: "Trust",
                                description: "Building confidence through honest service and a dependable shopping experience."
                            },
                            {
                                title: "Quality",
                                description: "Making quality and value important considerations in the products we offer."
                            },
                            {
                                title: "Convenience",
                                description: "Making it easier for customers to discover and shop for different products."
                            },
                            {
                                title: "Commitment",
                                description: "Continuously working to improve our services and customer experience."
                            }
                        ].map((value) => (
                            <div key={value.title}
                                className="bg-white p-7 rounded-xl shadow-md border hover:shadow-xl transition">
                                <h3 className="text-2xl font-bold text-[#6D071A] mb-4">
                                    {value.title}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {value.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* Closing Section */}
            <section className="bg-black text-white text-center px-8 py-20 mb-10">

                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Welcome to BasamboStore
                </h2>

                <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-8 mb-8">
                    We are building more than an online shopping destination.
                    We are building a brand rooted in family identity,
                    driven by ambition and focused on making shopping better.
                </p>

                <p className="text-[#EF4444] text-2xl font-bold">
                    BasamboStore — Shop Smart. Live Better.
                </p>

            </section>

        </main>
    );
};