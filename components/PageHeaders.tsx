import Image from "next/image"

interface PageHeaderProps {
    title: string
    subTitle?: string
    image: string
}

export default function PageHeader({ title, image, subTitle }: PageHeaderProps) {
    return (
        <div className="relative w-full h-[200px] flex items-center justify-center text-white mb-16">

            <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
            />

            <div className="absolute inset-0 bg-yellow-700/60"></div>

            {/* Title */}
            <div className="relative">
                <h1 className="text-3xl font-bold tracking-widest uppercase">
                    {title}
                </h1>
                <br />
                <h1 >
                    {subTitle}
                </h1>
            </div>

        </div>
    )
}