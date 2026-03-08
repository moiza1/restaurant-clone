import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function BussinesspartyCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/birthdaypartydubai.jpg"
                title="Business Party Catering Services"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Business Party Catering in Dubai
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Corporate events and meetings reflect your work culture and professionalism, so it’s crucial to trust only experienced and reliable business meeting catering service providers.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    No matter the requirements of your event, Ricky’s Restaurant Catering can bring a touch of elegance and sophistication to your business gatherings.
                </p>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Boost productivity at your next business meeting with our delectable food offerings. From early morning meetings to formal lunches and corporate dinners, our diverse range of services ensures your event is both impressive and successful.
                </p>
            </div>

            <ServiceSection
                title="Business Party Catering"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/seminarcatering.avif"

            >
                <div>
                    <p>
                        At Ricky’s Restaurant, our business meeting catering team, composed of skilled chefs and meticulous event planners, is dedicated to elevating the quality of your corporate events with exquisite food and presentation. Whether you seek classic crowd-pleasers, innovative flavors, simple breakfasts, or signature dishes crafted from high-quality ingredients, we guarantee an unforgettable experience
                    </p>
                    <p>
Our experts in business meeting catering understand that precise coordination is essential for quality service. For every corporate event, we aim to exceed client expectations by providing customized services tailored to specific needs. Our commitment extends beyond serving exceptional food; we offer comprehensive catering solutions designed to enhance your event.                    </p>

                    <p>
                        Whether your office is a small, close-knit team or a large organization with various departments, we can meet all your corporate catering needs in Dubai.
                    </p>
                </div>
                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}