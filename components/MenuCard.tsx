import Image from "next/image"

interface MenuCardProps {
  name: string
  price: string
  image: string
  description: string
}

export default function MenuCard({
  name,
  price,
  image,
  description
}: MenuCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl shadow-lg bg-white transition-transform duration-300 hover:-translate-y-2">

      <div className="relative h-64 overflow-hidden">

        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

      </div>

      {/* Content */}
      <div className="p-6">

        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-yellow-700">
            {name}
          </h3>

          <span className="text-red-950 font-semibold">
            {price}
          </span>
        </div>

        <p className="text-gray-600 mt-2 text-sm">
          {description}
        </p>

      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">

        {/* <button className="bg-white text-black px-5 py-2 rounded-lg font-semibold">
          View Dish
        </button> */}

      </div>

    </div>
  )
}