"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface Testimonial {
    id: number;
    name: string;
    role: string;
    content: string;
    image: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Siska",
        role: "Mahasiswa",
        content: "Halo Dekan adalah inovasi layanan yang patut diapresiasi. Mahasiswa dapat menyampaikan saran, keluhan, maupun pertanyaan dengan mudah, dan pihak fakultas bisa menindaklanjuti secara lebih terstruktur. Layanan ini meningkatkan transparansi serta kualitas pelayanan kampus.",
        image: "/images/testimoni-siska.png"
    }
];

const avatarIndicators = [
    { initials: "RB" },
    { initials: "AN" },
    { initials: "SM" }
];

export function TestimonialSection() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextTestimonial = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prevTestimonial = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            nextTestimonial();
        }, 6000); // Increased to 6 seconds for better readability
        return () => clearInterval(interval);
    }, [currentIndex]);

    const currentTestimonial = testimonials[currentIndex];

    return (
        <section id="testimonials" className="bg-corporate-light py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-corporate-blue font-semibold text-sm uppercase tracking-wide">Testimoni</span>
                    <h2 className="text-4xl font-bold text-corporate-gray mt-4">Apa Kata Mereka</h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Image
                            src="/images/banner-01-halodekan.png"
                            alt="Halo Dekan"
                            width={720}
                            height={405}
                            className="rounded-lg shadow-lg"
                            priority
                        />
                    </div>

                    <div className="relative">
                        <div className="testimonial-slider overflow-hidden shadow-lg rounded-lg bg-white border border-gray-200">
                            <div
                                className="testimonial-track flex transition-transform duration-700 ease-in-out"
                                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                            >
                                {testimonials.map((testimonial) => (
                                    <div key={testimonial.id} className="testimonial-slide w-full flex-shrink-0">
                                        <div className="bg-white p-8 rounded-lg">
                                            <div className="flex mb-4">
                                                <span className="text-yellow-400 text-xl">★★★★★</span>
                                            </div>
                                            <blockquote className="text-lg mb-6 leading-relaxed text-gray-700">
                                                &ldquo;{testimonial.content}&rdquo;
                                            </blockquote>
                                            <div className="flex items-center space-x-4">
                                                <Image
                                                    src={testimonial.image}
                                                    alt="Client testimonial"
                                                    width={48}
                                                    height={48}
                                                    className="w-12 h-12 rounded-full object-cover border-2 border-corporate-blue"
                                                />
                                                <div>
                                                    <div className="font-bold text-corporate-gray text-lg">{testimonial.name}</div>
                                                    <div className="text-corporate-blue text-sm font-medium">{testimonial.role}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-6">
                            <div className="flex items-center space-x-4">
                                <div className="flex -space-x-2">
                                    {avatarIndicators.map((avatar, index) => (
                                        <Image
                                            key={index}
                                            src={`https://placehold.co/75x75?text=${avatar.initials}&bg=1e3a8a&color=ffffff`}
                                            alt={avatar.initials}
                                            width={32}
                                            height={32}
                                            className="w-8 h-8 rounded-full border-2 border-corporate-blue"
                                            unoptimized
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={prevTestimonial}
                                    className="testimonial-prev w-10 h-10 bg-corporate-blue text-white hover:bg-corporate-accent rounded-full flex items-center justify-center transition-colors"
                                >
                                    ←
                                </button>
                                <div className="flex space-x-1">
                                    {testimonials.map((_, index) => (
                                        <div
                                            key={index}
                                            onClick={() => setCurrentIndex(index)}
                                            className={`testimonial-dot w-2 h-2 rounded-full cursor-pointer ${
                                                index === currentIndex ? "bg-corporate-blue" : "bg-gray-300"
                                            }`}
                                        ></div>
                                    ))}
                                </div>
                                <button
                                    onClick={nextTestimonial}
                                    className="testimonial-next w-10 h-10 bg-corporate-blue hover:bg-corporate-accent rounded-full flex items-center justify-center transition-colors text-white"
                                >
                                    →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
