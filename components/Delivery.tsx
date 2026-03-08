import Image from "next/image"
import Link from "next/link"

export default function DeliverySection() {
  return (
        <section className="bg-gray-50 pt-16 md:pt-20 lg:px-30 lg:pb-20">

      <div className="flex justify-center mb-16">
        <Link
          href="/menu"
          className="bg-[#c49a57] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#b48845] transition"
        >
          MORE MENU
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div className="bg-white rounded-2xl shadow-lg p-12 relative">

          <div className="absolute -top-10 -left-10 w-24 h-24 bg-[#d9c3a3] rounded-full opacity-80"></div>

          <p className="text-[#c49a57] text-lg mb-4">Get Delivery</p>

          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 leading-tight mb-8">
            On Your Desired Time
          </h2>

          <Link
            href="/order"
            className="inline-block bg-[#c49a57] text-white px-6 py-3 rounded-md font-semibold hover:bg-[#b48845] transition"
          >
            ORDER NOW
          </Link>
        </div>

        <div className="relative w-full h-[400px] rounded-xl overflow-hidden shadow-lg">
          <Image
            src="https://rickyrestaurants.com/wp-content/uploads/2024/05/sub-img-1024x576.jpg"
            alt="Food delivery"
            fill
            className="object-cover"
          />
        </div>

      </div>
    </section>
  )
}