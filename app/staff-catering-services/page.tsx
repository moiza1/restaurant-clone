import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function StaffCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/seminarcatering.avif"
                title="Staff Catering Services"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Staff Catering Services
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Ricky’s Restaurant is a leading catering company in Dubai, renowned for providing exceptional staff catering services. We understand that staff catering is crucial for maintaining employee satisfaction, and we offer a variety of menu options tailored to meet diverse dietary requirements and allergies.

                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    By providing nutritionally balanced yet delectable food, our top-notch staff catering services can enhance the well-being of your employees. This, in turn, positively impacts their productivity and the overall work environment. Trust Ricky’s Restaurant to deliver quality and satisfaction with every meal.
                </p>            </div>

            <ServiceSection
                title="Staff Catering Services"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/catering-2.png"

            >
                <div>
                    <p>At Ricky’s Restaurant, our mission is to provide staff catering services that offer healthy food options without compromising on taste. But our commitment goes beyond just the food. We strive to deliver excellent service by meticulously managing every detail, from meal preparation to delivery and logistics.
                    
                    </p>
                    <p>
Our staff catering services are designed to ensure timely delivery and precise adherence to your specifications. For more details about our customizable menu options, feel free to request a quote or contact our team of experts. We will tailor a catering solution that fits your business needs and budget.
</p>

<p>
    Whether your office is a small, close-knit team or a large organization with various departments, we can meet all your corporate catering needs in Dubai.
</p>
                </div>
                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}