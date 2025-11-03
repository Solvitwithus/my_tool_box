"use client";
/**
 * @author John Kamiru Mwangi
 * @date Oct 27 2025
 * @purpose Universal header component shared across the app
 */

import React from "react";
import { menuItems } from "./menu";
import Link from "next/link";
import Image from "next/image";
import Spongebob from "@/public/Profile_-_SpongeBob_SquarePants.webp";

function Header() {
  return (
   
        <header className="bg-black/10 text-amber-50 px-8 py-3 flex items-center w-full">
      {/* LEFT - App title */}
      <div className="flex flex-col leading-tight">
        <p className="font-semibold text-lg">My Tool Box</p>
        <p className="text-sm text-gray-300">John Kamiru Mwangi</p>
      </div>

      {/* CENTER - Menu Links */}
      <nav className="flex gap-6 text-sm ml-3">
        {menuItems.map((item, id) => (
          <Link
            href={item.path}
            key={id}
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 hover:text-black transition-colors"
          >
            {item.icon && <item.icon className="w-5 h-5 text-gray-700" />}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* RIGHT - Profile */}
      <div className="hidden md:flex items-center gap-3 absolute right-2 ">
        <p className="text-sm">Eng:</p>
        <div className="bg-blue-500 h-12 w-12 rounded-full flex items-center justify-center overflow-hidden">
          <Image
            src={Spongebob}
            alt="Profile"
            height={48}
            width={48}
            className="object-cover"
          />
        </div>
      </div>
      </header>

      
  );
}

export default Header;
