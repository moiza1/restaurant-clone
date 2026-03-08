import Image from "next/image"
import Link from "next/link"

export default function AboutSection() {
    return (
        <section className="bg-gray-50 pt-16 md:pt-20 lg:px-30 lg:pb-20">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

                {/* LEFT IMAGES */}
                <div className="flex flex-col gap-4 md:grid md:grid-cols-2">                    <Image
                    src="https://rickyrestaurants.com/wp-content/uploads/2024/05/img-1.jpg"
                    alt="food"
                    width={300}
                    height={400}
                    className="rounded-xl object-cover w-full h-[220px] md:h-[320px] transition-transform duration-300 hover:scale-105"
                />

                    <Image
                        src="https://rickyrestaurants.com/wp-content/uploads/2024/05/img-2.jpg"
                        alt="food"
                        width={300}
                        height={400}
                        className="rounded-xl object-cover w-full h-[260px] md:h-[360px] mt-6 transition-transform duration-300 hover:scale-105"
                    />


                </div>

                {/* RIGHT CONTENT */}
                <div className="text-center lg:text-left">

                    <p className="text-orange-500 font-semibold mb-3">
                        About us
                    </p>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-black leading-tight mb-6">
                        EAT WHAT MAKES YOU HAPPY
                    </h2>

                    <p className="text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0 text-gary-700 ">
                        Get the food that makes you drool! Ricky's Restaurant is one of the
                        finest restaurants to dine-in with the best combination of spices
                        according to your taste. Our professional staff is at your service
                        with food delivery, event catering, and other services.
                    </p>

                    <Link
                        href="/menu"
                        className="inline-block bg-orange-500 text-white px-6 py-3 rounded-md font-semibold
            hover:bg-black hover:text-white transition duration-300"
                    >
                        Order Now
                    </Link>

                    <div className="flex gap-4 p-6">
                        <Image
                            src="https://rickyrestaurants.com/wp-content/uploads/2024/05/img-3.jpg"
                            alt="food"
                            width={100}
                            height={100}
                            className="rounded-xl object-cover w-[150px] h-[100px] md:h-[200px] transition-transform duration-300 hover:scale-105"
                        />

                        <Image
                            src="https://rickyrestaurants.com/wp-content/uploads/2024/05/h2-sub-img-1536x1080.jpg"
                            alt="food"
                            width={100}
                            height={100}
                            className="rounded-xl object-cover w-[150px] h-[100px] md:h-[200px] transition-transform duration-300 hover:scale-105"
                        />
                    </div>

                </div>

            </div>
        </section>
    )
}