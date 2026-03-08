import PageHeader from "@/components/PageHeaders"
import { Phone, MapPin, Clock } from "lucide-react"

export default function ContactSection() {
    return (
        <section className="bg-gray-50">
            <div className="max-w-7xl mx-auto">

                <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/contact-bg-img1.jpg"
                title="Contact Us"
                />

                <div className="grid md:grid-cols-3 gap-8 mb-16 px-10 md:px-10 lg:px-30">

                    <div className="bg-gray-200 p-8 rounded-xl shadow-md text-center">
                        <Phone className="mx-auto text-amber-600 mb-4" size={36} />
                        <h3 className="text-xl font-semibold mb-2 text-amber-600">Call Us</h3>
                        <p className="text-gray-500">+971 50 123 4567</p>
                        <p className="text-gray-500">+971 50 987 6543</p>
                    </div>

                    <div className="bg-gray-200 p-8 rounded-xl shadow-md text-center">
                        <MapPin className="mx-auto text-amber-600 mb-4" size={36} />
                        <h3 className="text-xl font-semibold mb-2 text-amber-600">Address</h3>
                        <p className="text-gray-500">
                            123 Restaurant Street <br />
                            Dubai Marina, Dubai UAE
                        </p>
                    </div>

                    <div className="bg-gray-200 p-8 rounded-xl shadow-md text-center">
                        <Clock className="mx-auto text-amber-600 mb-4" size={36} />
                        <h3 className="text-xl font-semibold mb-2 text-amber-600">Opening Hours</h3>
                        <p className="text-gray-500">Mon - Fri: 9:00 AM - 10:00 PM</p>
                        <p className="text-gray-500">Sat - Sun: 10:00 AM - 11:00 PM</p>
                    </div>

                </div>

                {/* Contact Form */}
                <div className="bg-white shadow-lg rounded-xl p-10 max-w-4xl mx-auto">

                    <h3 className="text-2xl font-semibold mb-6 text-center text-black font-Serif">
                        Get in touch with us
                    </h3>

                    <form className="grid md:grid-cols-2 gap-6">

                        <input
                            type="text"
                            placeholder="First Name"
                            className="border rounded-md p-3 w-full placeholder-gray-400"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Last Name"
                            className="border rounded-md p-3 w-full placeholder-gray-400"
                            required
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="border rounded-md p-3 w-full placeholder-gray-400"
                            required
                        />

                        <input
                            type="text"
                            placeholder="Subject"
                            className="border rounded-md p-3 w-full md:col-span-2 placeholder-gray-400"
                        />

                        <textarea
                            placeholder="Your Message"
                            rows={5}
                            className="border rounded-md p-3 w-full md:col-span-2 placeholder-gray-400"
                            required
                        />

                        <button
                            type="submit"
                            className="bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition md:col-span-2 placeholder-gray-400"
                        >
                            Send Message
                        </button>

                    </form>
                </div>

            </div>

            <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg py-16">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.944153739722!2d55.129112299999996!3d25.069881899999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6df9813e9659%3A0x1176282fc8918be2!2sRicky&#39;s%20Restaurant!5e0!3m2!1sen!2sin!4v1772895945706!5m2!1sen!2sin"
                    width="600"
                    height="450"
                    className="w-full h-full border-0"
                    allowFullScreen loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </section>
    )
}