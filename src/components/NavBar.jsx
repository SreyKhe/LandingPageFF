"use client";

import React, { useState } from "react";
import Image from "next/image";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

export default function NavBar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-black text-white top-0 sticky w-full z-50 shadow ">
            <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo */}
                <div className="flex items-center">
                    <Image className="rounded-full" src="/logo5.png" alt="Logo" width={150} height={30} />
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-6">
                    <a href="#" className="hover:underline">
                        Home
                    </a>
                    <a href="/about" className="hover:underline">
                        About
                    </a>
                    <a href="/contact" className="hover:underline">
                        Contact
                    </a>
                </div>

                {/* Mobile Hamburger Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} aria-label="menu">
                        {isOpen ? <CloseIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                <div className="md:hidden bg-black px-4 pb-4 space-y-2">
                    <a href="#" className="block hover:underline">
                        Home
                    </a>
                    <a href="/about" className="block hover:underline">
                        About
                    </a>
                    <a href="/contact" className="block hover:underline">
                        Contact
                    </a>
                </div>
            )}
        </nav>
    );
}
