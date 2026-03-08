import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function BirthdayPartyCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/birthdaypartydubai.jpg"
                title="Birthday Catering Services"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Birthday Catering in Dubai
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    A day that comes only once a year deserves to be cherished and celebrated with delicious food and hassle-free catering.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    In Dubai, a birthday celebration is a special time for friends, family, and co-workers to come together. Whether you choose a venue or host the party at home, and whether you prefer a detailed buffet or a small, intimate gathering, Ricky’s Restaurant’s birthday catering services will handle all the details. You won’t have to worry about a thing. Whether you’re planning a kids’ birthday party or a celebration for your spouse, we’ve got you covered!
                </p>
            </div>

            <ServiceSection
                title="Professional Birthday Party Catering"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/birthdayparty.jpg"

            ><div 
                className="text-gray-700 leading-relaxed mb-20 text-sm">
                    <p>To make your birthday celebration in Dubai truly memorable, professional birthday party catering is a must. Here are a few benefits of choosing birthday party catering:</p><strong>Food for Your Party</strong><p>Enjoy your birthday without compromising on the food. Professional catering ensures that you can have fun, offer entertainment, give gifts, and indulge in delicious food without any hassle.</p>
                    <strong>Time Efficiency</strong>
                    <p>Planning a birthday party involves many details. By hiring birthday party catering services, you can save time and avoid the stress of setting up the food yourself, allowing you to manage your time more efficiently.</p>
                    <strong>Professional Setup</strong><p>Catering services provide a professional setup with themed décor and appealing food arrangements. The caterers will ensure everything looks and tastes fantastic.</p><p>Our birthday party catering services cater to everyone, from kids to adults! Whether you prefer grand celebrations or intimate gatherings, Ricky’s Restaurant knows how to make you happy. Whether it’s your birthday or your little one’s, you can count on Ricky’s Restaurant to make the day remarkable.</p>
                </div>
                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}