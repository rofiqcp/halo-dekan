"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
    { name: "Beranda", href: "/" },
    { name: "Informasi & Panduan", href: "/informasi-panduan" },
    { name: "Tim Pendamping", href: "/tim-pendamping" },
    { name: "Statistik & Laporan", href: "/statistik-laporan" },
    { name: "Kontak Admin", href: "/kontak-admin" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-md' : ''}`}>
            <div className="container mx-auto px-6 py-4">
                <nav className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Link href="/">
                            <div className="w-32 h-12 bg-corporate-light rounded-md flex items-center justify-center border border-gray-200">
                                <Image
                                    src="/images/halodekan.jpeg"
                                    alt="Halo Dekan Logo"
                                    width={128}
                                    height={48}
                                    className="w-full h-full object-cover rounded-md"
                                    priority
                                />
                            </div>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-corporate-gray hover:text-corporate-blue transition-colors font-medium ${
                                    pathname === link.href ? "text-corporate-blue font-semibold" : ""
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-corporate-gray hover:text-corporate-blue"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                    </div>

                    <Link
                        href="/aduan"
                        className="hidden md:block bg-corporate-blue text-white px-6 py-2 rounded-md font-semibold hover:bg-corporate-accent transition-colors"
                    >
                        Ajukan Aduan →
                    </Link>
                </nav>

                {/* Mobile Menu */}
                <div className={`${isOpen ? "block" : "hidden"} md:hidden mt-4 py-4 border-t border-gray-200`}>
                    <div className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={`text-corporate-gray hover:text-corporate-blue transition-colors font-medium ${
                                    pathname === link.href ? "text-corporate-blue font-semibold" : ""
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/aduan"
                            onClick={() => setIsOpen(false)}
                            className="bg-corporate-blue text-white px-6 py-2 rounded-md font-semibold hover:bg-corporate-accent transition-colors text-center"
                        >
                            Ajukan Aduan →
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
