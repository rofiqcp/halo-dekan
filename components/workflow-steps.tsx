"use client";

import React from "react";
import Image from "next/image";

export function WorkflowSteps() {
    return (
        <section id="alur-pengaduan" className="bg-white py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-corporate-blue font-semibold text-sm uppercase tracking-wide">Alur Pengaduan</span>
                    <h2 className="text-4xl font-bold text-corporate-gray mt-4">Bagaimana Cara Mengirim Laporan?</h2>
                </div>
                <div className="grid max-w-6xl mx-auto">
                    <Image
                        src="/images/alur-pengaduan-halodekan.jpeg"
                        alt="Alur Pengaduan"
                        width={1200}
                        height={675}
                        className="w-full h-auto"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
