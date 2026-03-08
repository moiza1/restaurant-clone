import MenuCard from "./MenuCard";
import { menu } from "@/app/menu/page";

export default function MenuDisplay() {
  return (
    <main className="bg-[#f7f7f7] min-h-screen py-16 px-6">

        <h2 className="text-center text-xl font-serif mb-6 text-yellow-700">
            Catering Menu
        </h2>
      
      <h1 className="text-center text-4xl font-serif mb-12 text-black">
        Grill Feast
      </h1>

      <div className="max-w-3xl mx-auto grid gap-6 md:grid-cols-2">
        {menu.map((item, index) => (
          <MenuCard key={index} {...item} />
        ))}
      </div>

    </main>
  );
}