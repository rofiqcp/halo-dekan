"use client";

import React, { useState } from "react";

const faqs = [
    {
        question: "Bagaimana saya dapat mengecek progress tindak lanjut aduan yang disampaikan melalui platform Halo Dekan?",
        answer: 'Mahasiswa dapat mengecek progress tindak lanjut aduan dengan mengeklik tombol "Cek Progress Aduan" yang tersedia pada menu "Informasi dan Panduan". Anda dapat menginput kode laporan yang diperoleh pada kolom nomor referensi aduan, selanjutnya klik cek progress aduan.'
    },
    {
        question: "Berapa lama aduan saya melalui platform Halo Dekan akan ditindaklanjuti?",
        answer: "Aduan mahasiswa melalui platform Halo Dekan akan ditindakjuti selama makasimal tiga hari kerja, sebagaimana terlampir pada infografis alur pengaduan yang ditampilkan di halaman beranda."
    },
    {
        question: "Apakah saya dapat menyampaikan aduan melalui platform Halo Dekan tanpa harus mencantumkan identitas mahasiswa?",
        answer: "Aduan akademik/ non akademik mahasiswa melalui platform Halo Dekan akan ditindaklanjuti lebih maksimal jika mahasiswa mencantumkan identitas secara lengkap (nama, NIM, prodi, email, dan nomor WA aktif) karena aduan dapat diverifikasi secara jelas. Platform Halo Dekan memungkinkan mahasiswa untuk dapat menyampaikan aduan tersebut secara anonim (tanpa mencantumkan identitas lengkap), namun hal ini akan mengakibatkan keterbatasan layanan kami karena kesulitan untuk mengakses/memverifikasi data. Kami akan sangat menjaga privasi data Anda."
    },
    {
        question: "Apa saja aduan yang dapat saya sampaikan melalui platform Halo Dekan?",
        answer: "Mahasiswa dapat menyampaikan aduan akademik maupun non akademik melalui platform Halo Dekan. Aduan tersebut akan ditindaklajuti sesuai alur pengaduan untuk membantu mengatasi permasalahan mahasiswa."
    },
];

export function FAQAccordion() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="faq" className="bg-white py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-corporate-blue font-semibold text-sm uppercase tracking-wide">FAQ</span>
                    <h2 className="text-4xl font-bold text-corporate-gray mt-4">Pertanyaan yang Sering Diajukan</h2>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="faq-item bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="faq-question w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                                >
                                    <span className="text-lg font-semibold text-corporate-gray pr-4">{faq.question}</span>
                                    <svg
                                        className={`faq-icon w-6 h-6 text-corporate-blue transition-transform duration-300 flex-shrink-0 ${activeIndex === index ? "rotate-180" : ""}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </button>
                                <div 
                                    className={`faq-answer overflow-hidden transition-all duration-300 ${activeIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                                >
                                    <div className="px-6 pb-5 text-gray-700">
                                        <p>{faq.answer}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
