"use client"

import { useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react"

export default function Navbar() {

  const [mobileOpen, setMobileOpen] = useState(false)
  const [cateringOpen, setCateringOpen] = useState(false);

  const closeMenu = () => {
    setMobileOpen(false)
    setCateringOpen(false)
  }

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50">

      <nav className="container mx-auto px-6 py-4">

        {/* Top Row */}
        <div className="flex items-center justify-between">

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 bg-gray-100 rounded"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} className="text-black" /> : <Menu size={22} className="text-black" />}
          </button>

          {/* Logo */}
          <img
            // width="200"
            src="https://rickyrestaurants.com/wp-content/uploads/2024/05/rickylogo-1024x230.png"
            alt="logo"
            className="w-35 lg:w-40 object-contain"
          />


          {/* DESKTOP MENU */}
          <ul className="hidden md:flex gap-8 font-medium text-yellow-700/75 items-center mt-4">

            <li>
              <Link href="/">Home</Link>
            </li>

            <li>
              <Link href="/menu">Menu</Link>
            </li>

            <li>
              <Link href="/about">About</Link>
            </li>

            {/* Catering Dropdown */}
            <li className="relative group">

              <span className="cursor-pointer flex items-center gap-1">
                Catering
                <ChevronDown size={16} />
              </span>

              <div className="absolute left-0 top-full pt-2 invisible opacity-0 group-hover:visible group-hover:opacity-100 transition">

                <ul className="bg-white shadow-lg rounded-md w-60">

                  <li className="relative group/sub">

                    <span className="flex justify-between items-center px-4 py-3 hover:bg-gray-100 cursor-pointer">
                      Private Catering
                      <ChevronRight size={16} />
                    </span>

                    <ul className="absolute left-full top-0 bg-white shadow-lg rounded-md w-56 invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition">

                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/wedding-catering">Wedding Catering</Link></li>
                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/birthday-party-catering">Birthday Party Catering</Link></li>
                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/yatch-party-catering">Yatch Party Catering</Link></li>
                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/special-occasion-catering">Special Occasion Catering</Link></li>
                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/kids-party-catering">Kids Party Catering</Link></li>
                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/get-together-catering">Get Together</Link></li>

                    </ul>
                  </li>

                  <li className="relative group/sub">

                    <span className="flex justify-between items-center px-4 py-3 hover:bg-gray-100 cursor-pointer">
                      Corporate Catering
                      <ChevronRight size={16} />
                    </span>

                    <ul className="absolute left-full top-0 bg-white shadow-lg rounded-md w-56 invisible opacity-0 group-hover/sub:visible group-hover/sub:opacity-100 transition">

                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/staff-catering-services">Staff Catering</Link></li>
                      <li className="px-4 py-2 hover:bg-gray-100"><Link href="/business-party-catering">Business Party Catering</Link></li>

                    </ul>
                  </li>

                </ul>
              </div>

            </li>

            <li>
              <Link href="/contact">Contact</Link>
            </li>

            {/* Reservation */}
            <Link
              href="/contact"
              className="bg-amber-500 text-white px-2 py-2 rounded-lg text-sm/2 lg:px-4 lg:py-2 lg:text-sm font-semibold hover:bg-[#b48845] transition"
            >
              Reservation
            </Link>

          </ul>
        </div>


      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (

        <div>

          <div className="md:hidden bg-white border-t shadow-lg">

            <ul className="flex flex-col p-6 gap-4 text-lg font-medium text-gray-700">

              <li><Link href="/" onClick={closeMenu}>Home</Link></li>

              <li><Link href="/menu" onClick={closeMenu}>Menu</Link></li>

              <li><Link href="/about" onClick={closeMenu}>About</Link></li>

              {/* Catering Mobile */}
              <li>

                <button
                  className="flex items-center justify-between w-full"
                  onClick={() => setCateringOpen(!cateringOpen)}
                >
                  Catering
                  <ChevronDown size={18} />
                </button>

                {cateringOpen && (
                  <ul className="ml-4 mt-2 space-y-2 text-gray-600">

                    <li className="font-semibold">Private Catering</li>
                    <li><Link href="/wedding-catering" onClick={closeMenu}>Wedding Catering</Link></li>
                    <li><Link href="/birthday-party-catering" onClick={closeMenu}>Birthday Party Catering</Link></li>
                    <li><Link href="/yatch-party-catering" onClick={closeMenu}>Yatch Party Catering</Link></li>
                    <li><Link href="/special-occasion-catering" onClick={closeMenu}>Special Occasion Catering</Link></li>
                    <li><Link href="/kids-party-catering" onClick={closeMenu}>Kids Party Catering</Link></li>
                    <li><Link href="/get-together-catering" onClick={closeMenu}>Get Together</Link></li>

                    <li className="font-semibold pt-2">Corporate Catering</li>
                    <li><Link href="/staff-catering-services" onClick={closeMenu}>Staff Catering</Link></li>
                    <li><Link href="/business-party-catering" onClick={closeMenu}>Business Party Catering</Link></li>

                  </ul>
                )}

              </li>

              <li><Link href="/contact" onClick={closeMenu}>Contact</Link></li>


            {/* Reservation */}
            <Link
              href="/contact"
              className="bg-amber-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[#b48845] transition"
              onClick={closeMenu}
            >
              Reservation
            </Link>

            </ul>

          </div>


        </div>


      )}

    </header>
  )
}