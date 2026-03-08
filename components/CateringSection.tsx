import Image from "next/image"
import Link from "next/link"

const cateringItems = [
    {
        title: "Wedding Catering",
        image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/4f70ac522dd448dc88c9f57887596a26-qpe6omzvkdpp3j974i61twuz2r5jb7jh01rcancwqg.jpg",
        link: "/wedding-catering",
    },
    {
        title: "Special Occasion",
        image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/catering-2-qpe6omzvkdpp3j974i61twuz2r5jb7jh01rcancwqg.png",
        link: "/special-occasion-catering",
    },
    {
        title: "Birthday Party Catering",
        image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/blog-image-3-qpe6onxpr7qzf57tz0koeemfo50wiwn7c6etrxbik8.jpg",
        link: "/birthday-party-catering",
    },
    {
        title: "Kids Party Catering",
        image: "https://rickyrestaurants.com/wp-content/uploads/2024/05/kidsparty.avif",
        link: "/kids-party-catering",
    },
    {
        title: "Staff Party",
        image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/event-detail-img-1-qpe6omzvkdpp3j974i61twuz2r5jb7jh01rcancwqg.jpg",
        link: "/staff-catering-services",
    },
    {
        title: "Yatch Party Catering",
        image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/Yacht-Catering-qpe6omzvkdpp3j974i61twuz2r5jb7jh01rcancwqg.png",
        link: "/yatch-party-catering",
    },
]

export default function CateringSection() {
    return (
        <section className="bg-gray-50 pt-16 md:pt-20 lg:px-30 lg:pb-20">
            <div className="max-w-7xl mx-auto px-6 text-center">

                <p className="text-amber-600 tracking-widest mb-2">CATERING</p>

                <h2 className="text-4xl font-semibold mb-6 text-yellow-700">
                    Organising Private & Corporate Parties
                </h2>

                <p className="max-w-3xl mx-auto mb-4 text-black text-sm">
                    Are you planning a private party, birthday, small or large event,
                    wedding or outdoor food catering? Treat your friends and your clients with one of the best restaurant food available in Dubai. We do more than catering services,
                    we create a holiday atmosphere and deliver the freshest and finest food to your place.
                    <br />
                    <br />
                    Any time of the day, promptly and at the highest quality, we cater the best for you. You can be rest assured that your event and especially – food – is in the right hands. We administer everything right on time, which is as important as the food itself.</p>

                <div className="grid md:grid-cols-3 gap-8">
                    {cateringItems.map((item, index) => (
                        <Link
                            key={index}
                            href={item.link}
                            className="group bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition"
                        >
                            <div className="relative h-[230px]">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="py-5 font-semibold text-gray-800">
                                {item.title.toUpperCase()}
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    )
}