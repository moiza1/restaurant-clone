import Image from "next/image"

const images = [
  "/food1.jpg",
  "/food2.jpg",
  "/food3.jpg",
  "/food4.jpg",
  "/food5.jpg",
  "/food6.jpg"
]

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="py-24 container mx-auto px-6"
    >

      <h2 className="text-4xl font-bold text-center mb-16">
        Food Gallery
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

        {images.map((img, index) => (
          <div
            key={index}
            className="relative h-64"
          >

            <Image
              src={img}
              alt="food"
              fill
              className="object-cover rounded-lg"
            />

          </div>
        ))}

      </div>

    </section>
  )
}