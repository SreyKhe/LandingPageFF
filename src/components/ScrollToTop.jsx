"use client";

import React, { useState, useEffect } from "react";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    // Show button when scrolled down 300px
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 10) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    // Scroll smoothly to top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <>
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-6 right-6 p-3 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg hover:bg-blue-700 transition"
                >
                    <ArrowUpwardIcon />
                </button>
            )}
        </>
    );
}
