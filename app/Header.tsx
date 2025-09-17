"use client";
import { useState } from "react";
import Image from "next/image";
import { X, Menu, WholeWord, WholeWordIcon, Globe, Globe2, ChevronRight, ChevronDown } from "lucide-react"; // for icons

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-[#111111] text-[#a2a2a2]">
       
      <nav className="w-full px-6 lg:px-24 sm:px-8 md:px-12 py-6 ">
        <div className="flex justify-between items-center  font-semibold">
          {/* Title */}
            <h1 className="text-xl text-[#e7e7e7] font-bold">Monday</h1>

          {/* Desktop Menu */}
          <ul className="hidden  md:flex justify-between font-sans text-sm space-x-6">
            <span className="flex  items-center gap-1 ">
                <li className="cursor-pointer ">Sevices</li>
            <ChevronDown size={14} className="font-bold"/>
            </span>
            <span className="flex  items-center gap-1 ">
            <li className="cursor-pointer ">UseCases </li>
            <ChevronDown size={14} className="font-bold"/>
            </span>
            <li className="cursor-pointer ">Server</li>
            <li className="cursor-pointer ">Pricing</li>
            <li className="cursor-pointer ">Blog</li> 
          </ul>

          {/* Right Section */}
          <div className="flex items-center space-x-4 cursor-pointer">
            <span className="flex  items-center ">
     <Image src="/icon.png" alt="logo" width={24} height={20} className="hidden sm:block" />          
 <h1 className="hidden sm:block text-sm">En</h1>
 <ChevronDown size={14} className="font-bold"/>
            </span>
            <p className="text-[#212121]">|</p>
           
            <h1 className="hidden sm:block text-[#929292] text-sm">contact</h1>
            <button className="bg-white text-[#464646] text-sm py-2 px-4 rounded-full cursor-pointer">
              Login
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden  text-[#e7e6e7] font-bold"
              onClick={() => setIsOpen(true)}
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 flex">
          <div className="w-48 bg-[#1d1d1d] shadow-xl p-6 space-y-6 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-[#e7e6e7]"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Sidebar Links */}
            <ul className="flex flex-col text-lg space-y-4 mt-12 ">
               <li className="cursor-pointer ">Sevices</li>
            <li className="cursor-pointer ">UseCases </li>
            <li className="cursor-pointer ">Server</li>
            <li className="cursor-pointer ">Pricing</li>
            <li className="cursor-pointer ">Blog</li> 
             <span className="flex  items-center ">
     <Image src="/icon.png" alt="logo" width={24} height={20} />          
 <h1 className="text-sm">En</h1>
            </span>
            <h1 className="cursor-pointer">Login</h1>
            </ul>
          </div>

          {/* Click outside closes sidebar */}
          <div
            className="flex-1"
            onClick={() => setIsOpen(false)}
          ></div>
        </div>
      )}
    </header>
  );
}
