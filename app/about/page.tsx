import PageHeader from "@/components/PageHeaders";

export default function About() {
  return (
    <section
      id="about"
      className="bg-gray-100 pb-24"
    >
      <PageHeader
        image="https://rickyrestaurants.com/wp-content/uploads/2024/05/RICKYS-RESTAURANT.jpg"
        title="About Us"
      />
      <div className="container mx-auto px-6 text-center max-w-3xl">

        <h2 className="text-xl font-bold mb-8 text-yellow-700">
          About Us
        </h2>

        <h1 className="text-4xl font-bold mb-8 text-yellow-700">
          Ricky Restaurants
        </h1>

        <p className="text-gray-700 leading-relaxed mb-20 text-sm">
          Welcome to Ricky’s Restaurant, where culinary excellence meets unparalleled service. Situated in the vibrant heart of Dubai, Ricky’s Restaurant is renowned for its exquisite dining experiences, offering a diverse menu that caters to both local and international palates. Our commitment to quality and passion for food is reflected in every dish we serve
        </p>

        <h3 className="text-black">
          Our Culinary Philosophy
        </h3>
        <p className="text-gray-700 leading-relaxed mb-20 text-sm">
          At Ricky’s Restaurant, we believe that great food starts with the finest ingredients. Our chefs are dedicated to sourcing the best produce, meats, and seafood from trusted suppliers. This commitment to quality ensures that every dish is prepared with care and precision. Whether you’re indulging in our signature dishes or exploring new flavors, you can expect a meal that is both delicious and nourishing.
        </p>

        <h3 className="text-black">
          Diverse Menu
        </h3>
        <p className="text-gray-700 leading-relaxed mb-20 text-sm">
          Our menu is a celebration of culinary diversity, offering a wide range of options to suit every taste. From rich, aromatic Asian delicacies and vibrant Middle Eastern specialties to classic Mediterranean fare and innovative international cuisine, we have something for everyone.
          Each dish is crafted to perfection, ensuring that your dining experience is nothing short of extraordinary.
        </p>

        <h3 className="text-black">
          Exceptional Catering Services
        </h3>
        <p className="text-gray-700 leading-relaxed mb-20 text-sm">
          In addition to our restaurant dining, Ricky’s Restaurant is proud to offer comprehensive catering services for all occasions. Whether you’re planning a corporate event, a wedding, or a private party, our catering team is here to make your event special. With tailored menus, impeccable service, and a focus on every detail, we bring the same level of excellence to our catered events as we do in our restaurant.
        </p>

        <h3 className="text-black">
          Our Team
        </h3>
        <p className="text-gray-700 leading-relaxed mb-20 text-sm">
          Our team at Ricky’s Restaurant is our greatest asset. From our talented chefs to our friendly and professional staff, everyone is dedicated to making your visit enjoyable.
          We take pride in our warm hospitality and strive to create a welcoming environment where you can relax and savor every moment.
        </p>


        <h3 className="text-black">
          Commitment to Excellence
        </h3>
        <p className="text-gray-700 leading-relaxed mb-20 text-sm">
          At Ricky’s Restaurant, we are committed to maintaining the highest standards in everything we do. From the freshness of our ingredients to the elegance of our presentation and the attentiveness of our service,
          we aim to exceed your expectations every time you visit.
        </p>

        <h3 className="text-black">
          Visit Us
        </h3>
        <p className="text-gray-700 leading-relaxed mb-4 text-sm">
          Join us at Ricky’s Restaurant and discover why we are a favorite among Dubai’s dining enthusiasts. Whether you’re looking for a casual meal with friends, a romantic dinner, or a place to celebrate a special occasion, Ricky’s Restaurant is the perfect choice. Come and experience the best of culinary artistry and hospitality in a setting that feels like home.
          <br />
          <br/>
          Thank you for choosing Ricky’s Restaurant. We look forward to serving you soon!
        </p>

      </div>

    </section>
  )
}