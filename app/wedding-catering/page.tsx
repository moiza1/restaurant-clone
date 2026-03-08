import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function WeddingCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/4f70ac522dd448dc88c9f57887596a26.jpg"
                title="Wedding Catering Services"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Wedding Catering Services in Dubai
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Wedding catering services in Dubai by Ricky’s Restaurant ensure your big day is unforgettable. We understand that your dream celebration demands unsurpassed service with the highest quality and meticulous attention to detail. That’s why our wedding catering services leave no stone unturned.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Our offerings include a wide range of elements, from interactive live cooking stations to barbecue stations, beverage bars, salad stations, cold and hot appetizers, and more. Additionally, we provide a variety of setup options tailored to the type of event you are planning.
                </p>
            </div>

            <ServiceSection
                title="Professional Wedding Party Catering"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/catering-3.png"

            >
                <div >
                    <div >
                        <p>With Ricky’s Restaurant, you’ll experience the best wedding catering Dubai has to offer. Simply give us a call, and rest assured that we’ll handle everything. From planning and managing to executing an unforgettable event, we provide delicious food, classy décor, and a hassle-free experience.</p><p>Our wedding catering services are versatile, capable of accommodating both intimate gatherings and grand celebrations. Flexibility and the highest standard of service are among our greatest strengths.</p><p>Here are some benefits of choosing our professional wedding catering services:</p><ul><li><strong>High-Quality Food</strong>: Prepared by experienced chefs.</li><li><strong>Variety</strong>: A wide selection of dishes and cuisines.</li><li><strong>Serving Options</strong>: Various meal styles and service options.</li><li><strong>Impressive Presentation</strong>: Beautifully presented dishes.</li><li><strong>Well-Trained Staff</strong>: Professional and courteous waitstaff.</li><li><strong>Meal Planning Assistance</strong>: Expert help in planning and selecting meals.</li></ul>								</div>
                </div>
                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}