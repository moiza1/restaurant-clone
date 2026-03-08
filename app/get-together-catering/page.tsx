import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function GetTogetherCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/catering-2.png"
                title="GET TOGETHER CATERING"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Get Together Catering
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Looking to elevate your next social gathering into a memorable occasion? Whether it’s a casual meet-up with family or a gathering of friends, hiring the right catering professionals can make all the difference. At Ricky’s Restaurant Catering, we offer top-notch services with a comprehensive approach.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Our mission is to deliver a seamless experience characterized by excellence in service and delightful cuisine. Let us know your requirements, and we’ll craft a plan tailored to your budget and party theme. We believe in offering more than just food delivery; our company provides a range of customizable services to meet your preferences. Plus, rest assured, no event size is too large for us to handle.
                </p>

            </div>

            <ServiceSection
                title="Get Together Catering Services"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/catering-2.png"

            >
                <div >
                    <p>Whether it’s a large gathering or an intimate affair, our attention to detail remains consistent. A get-together presents a wonderful opportunity to express gratitude to friends and family, and we excel at enhancing these moments with our exquisite menus. With a diverse selection of dishes available, you can mix and match to create a spread that delights every guest, whether it’s snack box catering or a lavish feast.</p><p>Our committed team of professionals ensures seamless execution and assists with all organizational aspects. We recognize that each client is unique and deserves a tailored experience that reflects their individuality. Whether you prefer a laid-back buffet, tempting finger foods, or an elegant sit-down dinner, Ricky’s Restaurant Catering offers solutions tailored to suit your event perfectly.</p>
                </div>

                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}