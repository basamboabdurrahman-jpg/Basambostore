import { useState } from "react";
import {
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaInstagram,
    FaFacebook,
    FaTwitter
} from "react-icons/fa";

export const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setSuccess("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.subject.trim() ||
            !formData.message.trim()
        ) {
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email)) {
            alert("Please enter a valid email address.");
            return;
        }

        setSuccess("Thank you! Your message has been submitted successfully.");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <main className="bg-white">

            {/* Hero Section */}
            <section className="bg-[#6D071A] text-white text-center px-8 py-24">

                <p className="uppercase tracking-[5px] text-red-200 mb-5">
                    Get In Touch
                </p>

                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Let's Connect!
                </h1>

                <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 leading-relaxed">
                    Have a question, suggestion or just want to say hello?
                    We'd love to hear from you. Let's start a conversation!
                </p>

            </section>


            {/* Contact Information and Form */}
            <section className="px-6 md:px-16 py-20">

                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">

                    {/* Contact Information */}
                    <div>

                        <p className="text-[#6D071A] font-semibold uppercase tracking-widest mb-4">
                            Contact Information
                        </p>

                        <h2 className="text-4xl font-bold mb-6">
                            We'd Love to Hear From You
                        </h2>

                        <p className="text-gray-600 text-lg leading-8 mb-10">
                            Your feedback and questions matter to us.
                            Feel free to reach out through any of the
                            channels below.
                        </p>

                        {/* Email */}
                        <div className="flex items-center gap-5 mb-8">

                            <div className="bg-[#6D071A] text-white p-4 rounded-xl text-2xl">
                                <FaEnvelope />
                            </div>

                            <div>
                                <h3 className="font-bold text-xl">Email Us</h3>
                                <p className="text-gray-500">
                                    hello@basambostore.com
                                </p>
                            </div>

                        </div>

                        {/* Phone */}
                        <div className="flex items-center gap-5 mb-8">

                            <div className="bg-[#6D071A] text-white p-4 rounded-xl text-2xl">
                                <FaPhone />
                            </div>

                            <div>
                                <h3 className="font-bold text-xl">Call Us</h3>
                                <p className="text-gray-500">
                                    +234 800 000 0000
                                </p>
                            </div>

                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-5 mb-10">

                            <div className="bg-[#6D071A] text-white p-4 rounded-xl text-2xl">
                                <FaMapMarkerAlt />
                            </div>

                            <div>
                                <h3 className="font-bold text-xl">Our Location</h3>
                                <p className="text-gray-500">
                                    Online Shopping Destination
                                </p>
                            </div>

                        </div>


                        {/* Social Media */}
                        <h3 className="font-bold text-xl mb-5">
                            Follow Our Journey
                        </h3>

                        <div className="flex gap-5">

                            <div className="bg-gray-100 p-4 rounded-full text-[#6D071A] text-xl hover:bg-[#6D071A] hover:text-white transition cursor-pointer">
                                <FaInstagram />
                            </div>

                            <div className="bg-gray-100 p-4 rounded-full text-[#6D071A] text-xl hover:bg-[#6D071A] hover:text-white transition cursor-pointer">
                                <FaFacebook />
                            </div>

                            <div className="bg-gray-100 p-4 rounded-full text-[#6D071A] text-xl hover:bg-[#6D071A] hover:text-white transition cursor-pointer">
                                <FaTwitter />
                            </div>

                        </div>

                    </div>


                    {/* Contact Form */}
                    <div className="bg-gray-50 shadow-xl rounded-2xl p-8 md:p-10">

                        <h2 className="text-3xl font-bold mb-3">
                            Send Us a Message
                        </h2>

                        <p className="text-gray-500 mb-8">
                            Fill in the form below and let us know how we can help.
                        </p>

                        <form onSubmit={handleSubmit}>

                            {/* Name */}
                            <div className="mb-5">

                                <label className="block font-semibold mb-2">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#6D071A] focus:ring-1 focus:ring-[#6D071A]"
                                />

                            </div>


                            {/* Email */}
                            <div className="mb-5">

                                <label className="block font-semibold mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#6D071A] focus:ring-1 focus:ring-[#6D071A]"
                                />

                            </div>


                            {/* Subject */}
                            <div className="mb-5">

                                <label className="block font-semibold mb-2">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is your message about?"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#6D071A] focus:ring-1 focus:ring-[#6D071A]"
                                />

                            </div>


                            {/* Message */}
                            <div className="mb-7">

                                <label className="block font-semibold mb-2">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows="5"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:border-[#6D071A] focus:ring-1 focus:ring-[#6D071A]"
                                />

                            </div>


                            {/* Success Message */}
                            {success && (
                                <p className="bg-green-100 text-green-700 p-4 rounded-lg mb-5">
                                    {success}
                                </p>
                            )}


                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full bg-[#6D071A] text-white py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition"
                            >
                                Send Message
                            </button>

                        </form>

                    </div>

                </div>

            </section>


            {/* Customer Support */}
            <section className="bg-gray-50 text-center px-8 py-20">

                <p className="text-[#6D071A] uppercase tracking-widest font-semibold mb-4">
                    We're Always Listening
                </p>

                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Your Voice Matters
                </h2>

                <p className="max-w-2xl mx-auto text-gray-600 text-lg leading-8">
                    At BasamboStore, we believe that great experiences begin
                    with good communication. Every question, suggestion and
                    feedback helps us improve and grow.
                </p>

            </section>


            {/* Closing Section */}
            <section className="bg-black text-white text-center px-8 py-20 mb-10">

                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                    Thank You for Choosing BasamboStore
                </h2>

                <p className="text-gray-300 text-lg mb-8">
                    We're glad to have you here.
                </p>

                <p className="text-red-500 text-2xl font-bold">
                    BasamboStore — Shop Smart. Live Better.
                </p>

            </section>

        </main>
    );
};
