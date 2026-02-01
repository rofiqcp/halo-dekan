"use client";

import React from "react";

export function ServicesSection() {
    return (
        <section id="visi-misi" className="bg-white py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-corporate-blue font-semibold text-sm uppercase tracking-wide">Our Purpose</span>
                    <h2 className="text-4xl font-bold text-corporate-gray mt-4">Visi dan Misi</h2>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Visi */}
                    <div className="bg-corporate-blue rounded-lg p-8 text-white shadow-lg">
                        <div className="flex items-center mb-6">
                            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4">
                                <svg className="w-6 h-6 text-corporate-blue" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold">Visi</h3>
                        </div>
                        <p className="text-lg leading-relaxed">
                            Sahabat Solusi Mahasiswa.
                        </p>
                        <p className="mt-4 text-lg leading-relaxed">
                            Visi utama platform ini adalah menjadi sahabat solusi bagi mahasiswa Sekolah Vokasi Universitas Diponegoro.
                        </p>
                    </div>

                    {/* Misi */}
                    <div className="bg-white rounded-lg p-8 shadow-lg border border-gray-200">
                        <div className="flex items-center mb-6">
                            <div className="w-12 h-12 bg-corporate-blue rounded-lg flex items-center justify-center mr-4">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path>
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-corporate-gray">Misi</h3>
                        </div>
                        <ul className="space-y-4 text-gray-700">
                            <li className="flex items-start">
                                <div className="w-2 h-2 bg-corporate-blue rounded-full mt-3 mr-3 flex-shrink-0"></div>
                                <span className="text-lg">Layanan Pelaporan Aman dan Nyaman <br /> Menyediakan layanan pelaporan yang aman, nyaman, dan profesional bagi mahasiswa.</span>
                            </li>
                            <li className="flex items-start">
                                <div className="w-2 h-2 bg-corporate-blue rounded-full mt-3 mr-3 flex-shrink-0"></div>
                                <span className="text-lg">Integrasi Unit Pendukung <br /> Mengintegrasikan unit- unit pendukung mahasiswa untuk penanganan masalah secara kolaboratif.</span>
                            </li>
                            <li className="flex items-start">
                                <div className="w-2 h-2 bg-corporate-blue rounded-full mt-3 mr-3 flex-shrink-0"></div>
                                <span className="text-lg">Budaya Kampus Terbuka <br /> Menumbuhkan budaya kampus yang terbuka dan peduli terhadap mahasiswa.</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
