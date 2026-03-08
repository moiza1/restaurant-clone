import AboutSection from "./AboutUs"
import CateringSection from "./CateringSection"
import Link from "next/link"
import DeliverySection from "./Delivery"
import MenuDisplay from "./MenuDisplay"

const Home = () => {
  return (
    <div>
      <section
        className="h-screen flex items-center justify-center text-white bg-cover bg-center"
        style={{ backgroundImage: "url('https://rickyrestaurants.com/wp-content/uploads/2024/05/event-img-1.png')" }}
      >
        <div className="bg-yellow-700/40 p-10 rounded-lg text-center">
          <p className="text-3xl font-serif mb-4">Welcome to Rickys Restaurant</p>
          <h1 className="text-5xl font-bold mb-16">
            Eat What makes You Happy
          </h1>
          <Link
            href="/contact"
            className="bg-yellow-700 text-white px-4 py-2 rounded-md text-md font-semibold hover:bg-yellow-200 hover:text-yellow-900 transition"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <AboutSection />
      <CateringSection />
      <MenuDisplay/>
      <DeliverySection />
    </div>
  )
}

export default Home