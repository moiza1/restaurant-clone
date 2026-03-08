import Image from "next/image"

type Props = {
  title: string
  image: string
  children: React.ReactNode
  about?: React.ReactNode
}

export default function ServiceSection({ title, image, children , about}: Props) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16 lg:px-30 lg:py-16 bg-slate-200">
      
      <div className="grid md:grid-cols-2 gap-12 items-start">

        {/* Image */}
        <div className="w-full h-[370px] relative">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover rounded-md"
          />
        </div>

        {/* Content */}
        <div>

          <h2 className="text-xl font-semibold text-[#b48845] mb-6">
            {title}
          </h2>

          <div className="space-y-4 text-gray-600 leading-relaxed">
            {children}
          </div>

        </div>

        <div>
          {about}
        </div>

      </div>

    </section>
  )
}