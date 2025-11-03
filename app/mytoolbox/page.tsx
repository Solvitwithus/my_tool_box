"use client";

/**
 *  @author John Kamiru Mwangi
 *  @date Oct 27 2025
 *  @purpose Display the nav buttons to the different pages (Enhanced UI)
 */

import React from "react";
import { Tools } from "@/assets/ui/tools";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

function Page() {
  return (
    <div className="min-h-screen bg-linear-to-r from-green-900 to-black p-1">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold mb-8 text-white text-left">
          Select Your Tool
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {Tools.map((val) => (
            <Link
              href={val.path}
              key={val.id}
              className="group flex flex-col items-center gap-3 p-6 bg-white rounded-2xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-linear-to-tr from-emerald-100 to-green-200 p-4 rounded-full">
                <Image
                  src={val.icon}
                  alt={val.name}
                  width={60}
                  height={60}
                  className="object-contain transition-transform group-hover:scale-110"
                />
              </div>

              <div className="flex items-center gap-2 text-gray-700">
                <span className="text-sm md:text-base font-medium group-hover:text-emerald-600 transition-colors">
                  {val.name}
                </span>
                <ArrowRight
                  size={18}
                  className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-emerald-500"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Page;
