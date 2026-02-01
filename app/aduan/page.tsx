"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronRight, Clock, Shield } from "lucide-react";

const programs = [
    "Teknologi Rekayasa Kimia Industri",
    "Rekayasa Perancangan Mekanik",
    "Teknologi Rekayasa Otomasi",
    "Teknologi Rekayasa Konstruksi Perkapalan",
    "Teknik Listrik Industri",
    "Perencanaan Tata Ruang dan Pertanahan",
    "Teknik Infrastruktur Sipil dan Perancangan Arsitektur",
    "Akuntansi Perpajakan",
    "Manajemen dan Administrasi Logistik",
    "Bahasa Asing Terapan",
    "Informasi dan Humas",
    "Lainnya"
];

export default function AduanPage() {
    const [description, setDescription] = useState("");
    const [charCount, setCharCount] = useState(0);

    const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const text = e.target.value;
        setDescription(text);
        setCharCount(text.length);
    };

    return (
        <div className="w-full">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
                        <a href="/" className="flex items-center gap-2 text-corporate-blue hover:underline">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12a9 9 0 0110-8.836c4.477 0 8.268 3.199 8.938 7.375m-9 5h.01M15 20H9a6 6 0 110-12h6a6 6 0 110 12z" />
                            </svg>
                            Beranda
                        </a>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">Ajukan Laporan</span>
                    </nav>
                </div>
            </div>

            {/* Hero Section */}
            <div className="bg-white py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-corporate-blue rounded-[2.5rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between min-h-[400px]">
                        {/* Text Content */}
                        <div className="relative z-10 w-full lg:w-1/2 text-white mb-8 lg:mb-0">
                            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
                                Ajukan Laporan
                            </h1>
                            <p className="text-xl sm:text-2xl font-light italic mb-4">
                                Silakan sampaikan apa yang mengganjal di hatimu. Ceritakan sejujurnya. Saya berjanji akan membaca dan menindaklanjuti dengan sepenuh hati.
                            </p>
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-0.5 bg-white opacity-60"></span>
                                <p className="text-sm font-semibold opacity-90">
                                    Dekan Sekolah Vokasi UNDIP
                                </p>
                            </div>
                        </div>
                        
                        {/* Image */}
                         <div className="relative w-full lg:w-[40%] h-[350px] lg:h-[450px] mt-8 lg:mt-0 flex items-end justify-center lg:justify-end">
                            <div className="relative w-full h-full">
                                <Image
                                    src="/images/dekan.jpeg"
                                    alt="Dekan Sekolah Vokasi"
                                    fill
                                    className="object-contain object-bottom"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <form className="bg-white rounded-3xl shadow-lg p-8 sm:p-12 border border-gray-200">
                        {/* Intro Text */}
                        <p className="text-gray-600 mb-12 text-center">
                            Isi dengan jujur dan jelas. Boleh menyertakan nama atau anonim. Semua laporan akan sampai ke meja Dekan (meski ditangani oleh tim sesuai kewenangannya).
                        </p>

                        {/* Name & NIM */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Nama Lengkap (opsional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="contoh: Budi Santoso"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    NIM (opsional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="contoh: 12345678"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition"
                                />
                            </div>
                        </div>

                        {/* Program Studi & Klasifikasi */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Program Studi
                                </label>
                                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition bg-white">
                                    {programs.map((program) => (
                                        <option key={program} value={program}>{program}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Klasifikasi <span className="text-red-500">*</span>
                                </label>
                                <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition bg-white">
                                    <option value="akademik">Akademik</option>
                                    <option value="non-akademik">Non Akademik</option>
                                    <option value="lainnya">Lainnya</option>
                                </select>
                            </div>
                        </div>

                        {/* WhatsApp & Email */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Nomor WhatsApp (opsional)
                                </label>
                                <input
                                    type="text"
                                    placeholder="contoh: 081234567890"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition"
                                />
                                <p className="text-xs text-gray-500 mt-2">💡 Jika diisi, Anda akan diarahkan ke WhatsApp setelah mengirim aduan</p>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    placeholder="contoh: budi@email.com"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition"
                                    required
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Deskripsi Masalah <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                value={description}
                                onChange={handleDescriptionChange}
                                placeholder="Jelaskan masalah Anda secara singkat dan jelas. Contoh: Saya mengalami kendala dalam mengakses sistem akademik untuk melihat nilai semester ini..."
                                rows={6}
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition resize-none"
                                required
                            />
                            <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                                <span>Minimal 10 karakter</span>
                                <span>{charCount}/1000</span>
                            </div>
                        </div>

                        {/* Confirmation */}
                        <div className="mb-8">
                            <label className="block text-sm font-semibold text-gray-700 mb-3">
                                Konfirmasi <span className="text-red-500">*</span>
                            </label>
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                                <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="w-5 h-5 rounded mt-0.5 border-gray-300 text-corporate-blue focus:ring-corporate-blue"
                                        required
                                    />
                                    <span className="text-sm text-gray-600">
                                        Saya yakin ingin mengirim aduan ini, dan saya bersedia menanggung resiko jika ada kesalahan dalam pengiriman aduan.
                                    </span>
                                </label>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-corporate-blue text-white py-4 rounded-lg font-bold hover:bg-blue-900 transition-colors mb-8"
                        >
                            AJUKAN ADUAN →
                        </button>

                        {/* Info Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-200 pt-8">
                            <div className="flex gap-4">
                                <Clock className="w-8 h-8 text-corporate-blue flex-shrink-0" />
                                <div>
                                    <p className="font-bold text-gray-800">Respons Cepat</p>
                                    <p className="text-sm text-gray-600">Aduan akan direspons dalam 1x24 jam kerja</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Shield className="w-8 h-8 text-corporate-blue flex-shrink-0" />
                                <div>
                                    <p className="font-bold text-gray-800">Kerahasiaan Terjamin</p>
                                    <p className="text-sm text-gray-600">Data dan identitas Anda akan dijaga kerahasiaannya</p>
                                </div>
                            </div>
                        </div>
                    </form>

                    {/* Back Link */}
                    <div className="mt-8 text-center">
                        <a href="/" className="inline-flex items-center gap-2 text-corporate-blue hover:underline font-semibold">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Kembali ke Beranda
                        </a>
                        <p className="mt-4 text-sm text-gray-400">© 2025 Halo Dekan. Semua Hak Dilindungi.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
