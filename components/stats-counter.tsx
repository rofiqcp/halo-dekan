"use client";

import React, { useEffect, useRef, useState } from "react";

const stats = [
    {
        label: "Akademik",
        value: 92,
    },
    {
        label: "Non Akademik",
        value: 12,
    },
    {
        label: "Tidak ada data",
        value: null,
    },
];

export function StatsCounter() {
    const [isVisible, setIsVisible] = useState(false);
    const [counters, setCounters] = useState(stats.map(() => 0));
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && !isVisible) {
                        setIsVisible(true);
                    }
                });
            },
            { threshold: 0.5 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [isVisible]);

    useEffect(() => {
        if (!isVisible) return;

        stats.forEach((stat, index) => {
            if (stat.value === null) return;

            const target = stat.value;
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    setCounters((prev) => {
                        const newCounters = [...prev];
                        newCounters[index] = Math.floor(current);
                        return newCounters;
                    });
                    requestAnimationFrame(updateCounter);
                } else {
                    setCounters((prev) => {
                        const newCounters = [...prev];
                        newCounters[index] = target;
                        return newCounters;
                    });
                }
            };
            updateCounter();
        });
    }, [isVisible]);

    return (
        <section ref={sectionRef} id="founder" className="bg-corporate-light py-20">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                        <h2 className="text-4xl font-bold text-corporate-blue mb-6">
                            Top 3 <span className="text-corporate-gray">Masalah</span>
                        </h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            {stats.map((stat, index) => (
                                <div key={index} className="text-center">
                                    {stat.value !== null ? (
                                        <div
                                            className="text-4xl font-bold text-corporate-blue mb-2 counter"
                                            data-target={stat.value}
                                        >
                                            {counters[index]}
                                        </div>
                                    ) : (
                                        <div className="text-4xl font-bold text-gray-300 mb-2">-</div>
                                    )}
                                    <div className={`font-medium ${stat.value !== null ? "text-gray-600" : "text-gray-400"}`}>
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <p className="text-gray-600 text-sm leading-relaxed mt-4">
                            *) data berdasarkan klasifikasi laporan yang telah diterima
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
