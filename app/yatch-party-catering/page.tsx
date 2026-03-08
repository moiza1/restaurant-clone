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
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/Yacht-Catering.png"
                title="Yatch Party Catering Services"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Yatch Party Catering in Dubai
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Welcome to Ricky’s Restaurant Catering, where we redefine luxury catering services in Dubai. At Ricky’s Restaurant Catering, we are passionate about the culinary arts and committed to delivering the finest catering experiences, especially when it comes to yacht catering for Dubai clients.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    As specialists in yacht catering, we take pride in curating tailored menus that perfectly blend gourmet excellence with the vibrant flavors of the sea. Our dedication to culinary excellence is matched only by our meticulous planning. From crafting bespoke menus to managing the finest supplies, coordinating with top-tier vendors, and organizing a professional waitstaff, we ensure every detail is seamlessly orchestrated to create an unforgettable dining experience on the high seas.
                </p>
                <p>
                    hen you choose Ricky’s Restaurant Catering for your yacht catering needs, you’re not just hiring a catering service; you’re embarking on a culinary journey that will leave your guests astounded. Whether it’s an intimate gathering or a grand celebration, our team is here to make your yacht event truly exceptional.
                </p>
            </div>

            <ServiceSection
                title="Luxury Yacht Catering Services in Dubai"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/Yacht-Catering.png"

            >
                <div >
                    <p>Indulge in the epitome of opulence with luxury yacht catering services in Dubai. Hosting a memorable event on the serene waters of Dubai offers an unmatched level of extravagance. Whether you’re celebrating a milestone birthday or craving an unparalleled aquatic experience, yacht catering in Dubai sets the stage for an unforgettable voyage.</p><strong>Luxury Yacht Parties</strong><p>Elevate your celebrations to new heights with a luxury yacht party in Dubai. Imagine you and your guests aboard a gleaming vessel, surrounded by the mesmerizing Dubai skyline. Our yacht birthday party services promise an exclusive and intimate ambiance, ensuring your special day is nothing short of magical.</p><strong>Yacht Catering Excellence</strong><p>When it comes to catering for yacht parties, every detail matters. Our yacht catering company in Dubai prides itself on crafting exquisite menus that tantalize your taste buds while you cruise the azure waters. From delectable seafood platters to gourmet delicacies, we ensure that the food for your yacht party is exceptional.</p>								</div>
                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}