import MenuCard from "@/components/MenuCard"
import PageHeader from "@/components/PageHeaders"
import Image from "next/image"

 export const menu = [
  {
    name: "Caesar Salad",
    price: "$22",
    image: "https://rickyrestaurants.com/wp-content/uploads/2024/05/Caesar-Salad-768x512.jpg",
    description: "Crisp romaine lettuce tossed with creamy Caesar dressing, Parmesan cheese, and homemade croutons"
  },
  {
    name: "Grilled Chicken Bone",
    price: "$18",
    image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/Grilled-Chicken-Thighs-Square-new-480x270-1-qpe6omzucix9hj3gplavpu0m1exwngbr496658vopc.jpeg",
    description: "Grilled chicken bone-in, seasoned to perfection and bursting with savory flavor, served with your choice of delectable sides"
  },
  {
    name: "Hummus",
    price: "$28",
    image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/hummus-index-6463bace4bba5-qpe6omzucix9hj3gplavpu0m1exwngbr496658vopc.jpeg",
    description: "Smooth and savory chickpea hummus, drizzled with extra virgin olive oil, and served with warm pita bread"
  },
  {
    name: "Pasta (White or Pink)",
    price: "$14",
    image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/PinkSaucePasta02-qpe6omzucix9hj3gplavpu0m1exwngbr496658vopc.jpg",
    description: "Al dente pasta served with your choice of creamy white sauce or tangy pink sauce, topped with freshly grated Parmesan cheese"
  },
  {
    name: "Tahina",
    price: "$19",
    image: "https://rickyrestaurants.com/wp-content/uploads/2024/05/Tahina-768x512.jpg",
    description: "Rich and velvety tahini sauce made with sesame paste, garlic, lemon juice, and a hint of olive oil."
  },
  {
    name: "Seasoned Rice",
    price: "$16",
    image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/seasoned-rice-qpe6omzt4o543tlvgprxvb396zydmn3mj7bx0bny70.jpg",
    description: "Fluffy seasoned rice, infused with aromatic herbs and spices, offering a fragrant and flavorful complement to any dish"
  },
  {
    name: "Mutton Kofta",
    price: "$24",
    image: "https://rickyrestaurants.com/wp-content/uploads/2024/05/muttonkofta-768x512.jpg",
    description: "Juicy mutton seekh kebabs, expertly seasoned with aromatic spices and grilled to perfection"
  },
  {
    name: "Potato Wedges",
    price: "$14",
    image: "https://rickyrestaurants.com/wp-content/uploads/elementor/thumbs/potatow-qpe6omzt4o543tlvgprxvb396zydmn3mj7bx0bny70.jpg",
    description: "Crispy potato wedges or golden French fries, seasoned to perfection and served with your choice of dipping sauce"
  },
  {
    name: "Chicken Skewers",
    price: "$14",
    image: "https://rickyrestaurants.com/wp-content/uploads/2024/05/hm-img-5.jpg",
    description: "Tender chicken skewers marinated in a flavorful blend of spices, grilled to juicy perfection, served with your choice of dipping sauce"
  }
]

export default function MenuPage() {
  return (
    <section className="pb-32">

      <PageHeader
        title="Catering Menu"
        image="https://rickyrestaurants.com/wp-content/uploads/2024/05/contact-bg-img.jpg"
      />
     
     <div className="container mx-auto">
      <h1 className="text-4xl font-serif text-center mb-16 text-black">
        RICKYS GRILL FEAST
      </h1>

      <div className="grid px-4 md:grid-cols-2 lg:grid-cols-3 gap-10">

        {menu.map((item, index) => (
          <MenuCard key={index} {...item} />
        ))}

      </div>
      </div>

    </section>
  )
}