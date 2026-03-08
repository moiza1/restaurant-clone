import PageHeader from "@/components/PageHeaders";
import ServiceSection from "@/components/CommonCateting";
import Link from "next/link";

export default function KidsPartyCatering() {
    return (
        <section
            id="about"
            className="bg-gray-100 pb-24"
        >
            <PageHeader
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/kidsparty.avif"
                title="KIDS PARTY CATERING"
            />
            <div className="container mx-auto px-6 text-center max-w-3xl">

                <h2 className="text-xl font-bold mb-8 text-yellow-700">
                    Catering
                </h2>

                <h1 className="text-4xl font-bold mb-8 text-yellow-700">
                    Kids Party Catering
                </h1>

                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    Finding a kids party catering company can be overwhelming, with a lengthy checklist and selective food choices to consider. When selecting the team to support you for such an event, you need kids party food catering partners who can offer complete catering solutions.
                </p>
                <p className="text-gray-700 leading-relaxed mb-20 text-sm">
                    The good news is, your search for a reliable kids party catering partner ends here with Ricky’s Restaurant. We specialize in providing custom-built solutions for each party. Additionally, we offer a special kids menu that will add more excitement to your child’s special day.
                </p>

            </div>

            <ServiceSection
                title="Expert Children's Party Food Catering Services"
                image="https://rickyrestaurants.com/wp-content/uploads/2024/05/kidsparty.avif"

            >
                <div>
                    <p>Ricky’s Restaurant, with its nationwide offerings, has successfully executed numerous projects, providing us with the expertise to discern between kids party catering and standard catering services. Children are among our most challenging yet cherished clients. Ricky’s Restaurant has consistently supported various kids party food catering events, understanding the unique needs and potential concerns associated with children-centric gatherings.</p><p>Moreover, Ricky’s Restaurant has established a reputation as a premier provider of children’s party catering services. Since our inception, we have effectively managed a diverse array of parties and events specifically tailored for children.</p>
                </div>

                <Link href="/contact" className="bg-amber-500 text-white px-6 py-2 rounded-lg text-md font-semibold hover:bg-[#b48845] transition">Contact</Link>



            </ServiceSection>

        </section>
    )
}