import React from "react";
import Image from "next/image";

export default function InformationPage() {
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
                                &quot;Saya ingin memastikan setiap mahasiswa tahu haknya, dan tahu bagaimana cara menyuarakannya.&quot;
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

            {/* Information Content */}
            <div className="bg-white py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                         <h2 className="text-3xl font-bold text-corporate-gray">Informasi Lengkap</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Column */}
                        <div className="space-y-12">
                            <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-xl font-bold text-corporate-gray mb-6">Jenis Aduan yang Dapat Diajukan</h3>
                                <ul className="space-y-4">
                                    {[
                                        "Mahasiswa SV UNDIP bisa melapor",
                                        "Semua laporan masuk ke dashboard Dekan",
                                        "Boleh anonim",
                                        "Ditangani tim sesuai kategori",
                                        "Kategori: Akademik, Tugas Akhir, DO, Finansial, Mental Health, Keluarga"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-600">
                                            <span className="text-corporate-blue font-bold mt-1">•</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                <h3 className="text-xl font-bold text-corporate-gray mb-6">Tips Pengajuan Aduan Efektif</h3>
                                <div className="space-y-6">
                                    {[
                                        {
                                            title: "Jelaskan Masalah Secara Detail",
                                            desc: "Berikan informasi yang lengkap dan spesifik tentang masalah yang Anda hadapi."
                                        },
                                        {
                                            title: "Sertakan Bukti Pendukung",
                                            desc: "Upload dokumen, screenshot, atau file yang relevan dengan aduan Anda."
                                        },
                                        {
                                            title: "Gunakan Email Aktif",
                                            desc: "Pastikan menggunakan email yang aktif untuk menerima notifikasi dan update."
                                        }
                                    ].map((tip, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                                                <span className="text-emerald-600 text-lg font-bold">✓</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-corporate-gray mb-2">{tip.title}</h4>
                                                <p className="text-gray-600 text-sm">{tip.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        {/* Right Column - CTA Section */}
                        <div>
                            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200">
                                <h2 className="text-2xl font-bold text-corporate-gray mb-4">Siap Mengajukan Aduan?</h2>
                                <p className="text-gray-600 mb-8">
                                    Gunakan panduan di atas untuk mengajukan aduan dengan efektif dan dapatkan solusi yang Anda butuhkan.
                                </p>
                                <div className="space-y-4">
                                    <a href="/aduan" className="block w-full bg-corporate-blue text-white py-3 px-6 rounded-xl font-bold text-center hover:bg-blue-900 transition-colors">
                                        Ajukan Aduan Sekarang
                                    </a>
                                    <a href="/check-progress" className="block w-full bg-gray-100 text-corporate-gray py-3 px-6 rounded-xl font-bold text-center hover:bg-gray-200 transition-colors">
                                        Cek Progress Aduan
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
