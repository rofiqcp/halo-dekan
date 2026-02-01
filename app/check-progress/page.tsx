import React from "react";
import Image from "next/image";

export default function CheckProgressPage() {
    return (
        <div className="w-full">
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
                                &quot;Kami Tidak Diam. Saya Pantau Setiap Perkembangan.&quot;
                            </p>
                            <div className="flex items-center gap-3">
                                <span className="w-8 h-0.5 bg-white opacity-60"></span>
                                <p className="text-sm font-semibold opacity-90">
                                    Dekan Sekolah Vokasi
                                </p>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative w-full lg:w-[40%] h-[350px] lg:h-[450px] mt-8 lg:mt-0 flex items-end justify-center lg:justify-end">
                            <div className="relative w-full h-full">
                                <Image
                                    src="/images/dekan.jpeg"
                                    alt="Founder Sekolah Vokasi UNDIP"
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
            <div className="bg-white py-12 sm:py-16">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-corporate-gray">Cek Progress Aduan</h2>
                        <p className="text-gray-600 mt-3">
                            Masukkan kode laporanmu untuk melihat progresnya. Saya pastikan semua laporan tidak dibiarkan begitu saja.
                        </p>
                    </div>

                    <form className="bg-white border border-gray-200 rounded-2xl p-8 sm:p-10">
                        <div className="space-y-4">
                            <label className="block text-sm font-semibold text-gray-700">
                                Nomor Referensi Aduan
                            </label>
                            <input
                                type="text"
                                placeholder=""
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-corporate-blue focus:ring-1 focus:ring-corporate-blue outline-none transition"
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-6 w-full bg-corporate-blue text-white py-3 rounded-lg font-bold hover:bg-blue-900 transition-colors"
                        >
                            CEK PROGRESS ADUAN
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <a href="/" className="inline-flex items-center gap-2 text-corporate-blue hover:underline font-semibold">
                            ← Kembali ke Beranda
                        </a>
                        <p className="mt-4 text-sm text-gray-400">© 2025 Halo Dekan. Semua Hak Dilindungi.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
