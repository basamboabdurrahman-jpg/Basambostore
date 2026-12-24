import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

export const Footer = () => {
    return (
        <footer className="bg-[#6D071A] text-white px-6 mt-10 md:px-10 lg:px-20 pt-12">

            {/* Main Footer */}
            <div className="border-t border-white/40 py-10 grid grid-cols-2 md:grid-cols-4 gap-10">

                {/* Company */}
                <div className="space-y-3">

                    <p className="font-bold text-xl mb-5">BasamboStore</p>

                    <p className="text-sm text-gray-200 leading-6">
                        More than a store. A family identity built on ambition
                        and a commitment to making shopping better.
                    </p>

                    <Link to="/about" className="block hover:text-red-300 transition">
                        About Us
                    </Link>

                    <Link to="/about" className="block hover:text-red-300 transition">
                        Our Story
                    </Link>

                    <Link to="/contact" className="block hover:text-red-300 transition">
                        Contact Us
                    </Link>

                </div>


                {/* Customer Support */}
                <div className="space-y-3">

                    <p className="font-bold text-xl mb-5">Support</p>

                    <Link to="/contact" className="block hover:text-red-300 transition">
                        Customer Service
                    </Link>

                    <Link to="/contact" className="block hover:text-red-300 transition">
                        Help Center
                    </Link>

                    <Link to="/contact" className="block hover:text-red-300 transition">
                        FAQs
                    </Link>

                    <Link to="/contact" className="block hover:text-red-300 transition">
                        Shipping Information
                    </Link>

                    <Link to="/contact" className="block hover:text-red-300 transition">
                        Returns & Refunds
                    </Link>

                </div>


                {/* Categories */}
                <div className="space-y-3">

                    <p className="font-bold text-xl mb-5">Categories</p>

                    <Link to="/clothes" className="block hover:text-red-300 transition">
                        Clothes
                    </Link>

                    <Link to="/bags" className="block hover:text-red-300 transition">
                        Bags
                    </Link>

                    <Link to="/shoes" className="block hover:text-red-300 transition">
                        Shoes
                    </Link>

                    <Link to="/watches" className="block hover:text-red-300 transition">
                        Watches
                    </Link>

                    <Link to="/all" className="block hover:text-red-300 transition">
                        All Products
                    </Link>

                </div>


                {/* Shopping */}
                <div className="space-y-3">

                    <p className="font-bold text-xl mb-5">Shopping</p>

                    <Link to="/all" className="block hover:text-red-300 transition">
                        All Products
                    </Link>

                    <Link to="/sports" className="block hover:text-red-300 transition">
                        Sports
                    </Link>

                    <Link to="/groceries" className="block hover:text-red-300 transition">
                        Groceries
                    </Link>

                    <Link to="/electronics" className="block hover:text-red-300 transition">
                        Electronics
                    </Link>

                </div>

            </div>


            {/* Social Media */}
            <div className="border-t border-white/40 py-7 flex flex-col md:flex-row items-center justify-between gap-5">

                <p className="font-semibold text-lg">
                    Follow BasamboStore
                </p>

                <div className="flex items-center gap-6 text-2xl">

                    <FaInstagram className="cursor-pointer hover:text-red-300 transition" />

                    <FaFacebook className="cursor-pointer hover:text-red-300 transition" />

                    <FaTwitter className="cursor-pointer hover:text-red-300 transition" />

                </div>

            </div>


            {/* Bottom Section */}
            <div className="border-t border-white/40 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center">

                <p className="text-sm">
                    © 2026 BasamboStore. All rights reserved.
                </p>

                <p className="text-sm">
                    Designed and developed by BasamboStore.
                </p>

            </div>

        </footer>
    );
};
