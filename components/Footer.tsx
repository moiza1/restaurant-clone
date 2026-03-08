"use client";

import Image from "next/image";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoStorefront } from "react-icons/io5";
import { BsPhone } from "react-icons/bs";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f6f6f6] px-4 py-16 lg:px-20 border-t border-gray-300">
      <div className="max-w-7xl mx-auto grid gap-10 md:grid-cols-2 lg:grid-cols-4">

        <div>
          <h3 className="font-semibold mb-6 tracking-wide text-black text-sm">CONTACT US</h3>

          <div className="flex gap-3 mb-4 text-gray-600 text-sm">
            <IoStorefront className="text-yellow-700 mt-1" />
            <p>
              Shop No. 5, Marina Pearl View Hotel Apt, Waterfront
              Al Masara Street, Dubai Marina
            </p>
          </div>

          <div className="flex gap-3 mb-4 text-gray-600 text-sm">
            <BsPhone className="text-yellow-700 mt-1" />
            <p>+971 54 339 2616</p>
          </div>

          <div className="flex gap-3 mb-4 text-gray-600 text-sm">
            <FaPhoneAlt className="text-yellow-700 mt-1" />
            <p>+971 4 514 7066</p>
          </div>

          <div className="flex gap-3 mb-4 text-gray-600 text-sm">
            <MdEmail className="text-yellow-700 mt-1" />
            <p>director@rickyrestaurants.com</p>
          </div>

          <div className="flex gap-3">
            <div className="w-9 h-9 flex items-center justify-center bg-blue-600 text-white rounded-full">
              <FaFacebookF size={14} />
            </div>
            <div className="w-9 h-9 flex items-center justify-center bg-blue-500 text-white rounded-full">
              <FaLinkedinIn size={14} />
            </div>
            <div className="w-9 h-9 flex items-center justify-center bg-black text-white rounded-full">
              <FaInstagram size={14} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-6 tracking-wide text-black text-sm">SERVICES</h3>

          <ul className="space-y-3 text-gray-600 text-sm">
            <li><Link href="/yatch-party-catering">Yatch Party Catering In Dubai</Link></li>
            <li><Link href="/birthday-party-catering">Birthday Party Catering</Link></li>
            <li><Link href="/wedding-catering">Wedding Catering in dubai</Link></li>
            <li><Link href="/business-party-catering">Business Party Catering</Link></li>
            <li><Link href="/get-together-catering">Private Catering</Link></li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="font-semibold mb-6 tracking-wide text-black text-sm">QUICKLINKS</h3>

          <ul className="space-y-3 text-gray-600 text-sm">
            <li> <Link href="/contact">Reservation</Link></li>
            <li>Privacy Policy</li>
            <li>Terms & Condition</li>
          </ul>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-4">
            <Image src="https://rickyrestaurants.com/wp-content/uploads/2024/05/foot-img-1.jpg" alt="" width={100} height={80} className="rounded-lg object-cover"/>
            <Image src="https://rickyrestaurants.com/wp-content/uploads/2024/05/foot-img-2.jpg" alt="" width={100} height={80} className="rounded-lg object-cover"/>
            <Image src="https://rickyrestaurants.com/wp-content/uploads/2024/05/foot-img-3.jpg" alt="" width={100} height={80} className="rounded-lg object-cover"/>
            <Image src="https://rickyrestaurants.com/wp-content/uploads/2024/05/foot-img-4.jpg" alt="" width={100} height={80} className="rounded-lg object-cover"/>
          </div>
        </div>

      </div>
    </footer>
  );
}
