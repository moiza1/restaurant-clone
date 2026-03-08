import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function YatchPartyCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/1524212633950.jpg"
                title="SPECIAL OCCASION CATERING"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Special Occasion Catering
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    We know you have been looking for a committed special occasion catering company for your special day. Having special event catering professionals is like a cherry on top, ensuring your big day is adorned with delicious food. One of the leading providers of such exceptional service is Ricky’s Restaurant Catering.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Ricky’s Restaurant aims to make the process of hiring a special occasion catering company accessible
                </p>

            </div>

            <ServiceSection
                title="Special Occasion Catering Services in Dubai"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/1524212633950-1024x682.jpg"

            >
                <div >
                    <p>Ricky’s Restaurant Catering is a high-end, Dubai-based special occasion catering company that combines elegance and quality for the ultimate guest experience. We offer culinary services of the highest caliber to bring your ideas to life.</p><p>Providing clients with delectable menus to suit every taste is the hallmark of our catering services. Using the finest ingredients, our chefs craft exquisite flavor combinations for you.</p><p><strong>Special Event Catering:</strong> Special occasion catering is an indispensable part of your event, as it is directly associated with the food. Often, guests may forget other details of the event but will always remember the food. Ricky’s Restaurant ensures every special event becomes memorable with its delectable menu.</p>
                </div>

                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}