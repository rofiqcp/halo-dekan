import React from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function InformationPage() {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <div className="bg-white py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-corporate-gray mb-6">
                                Ajukan Laporan
                            </h1>
                            <blockquote className="text-lg text-gray-600 italic border-l-4 border-corporate-blue pl-6 mb-8">
                                &quot;Saya ingin memastikan setiap mahasiswa tahu haknya, dan tahu bagaimana cara menyuarakannya.&quot;
                                <br />
                                <span className="text-sm font-semibold not-italic text-gray-800 mt-2 block">— Dekan Sekolah Vokasi UNDIP</span>
                            </blockquote>
                        </div>
                        <div className="relative h-[400px] sm:h-[500px]">
                            <Image
                                src="/images/banner-01-halodekan.jpg"
                                alt="Founder Sekolah Vokasi UNDIP"
                                fill
                                className="object-cover rounded-3xl"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Information Content */}
            <div className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Column */}
                        <div className="space-y-12">
                            <section>
                                <h2 className="text-3xl font-bold text-corporate-gray mb-6">Informasi Lengkap</h2>
                            </section>

                            <section>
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

                            <section>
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
                                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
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

            {/* Old Sidebar Section - commented out for future use */}
            {/* <div className="space-y-8">
                        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
                            <h3 className="text-lg font-bold text-corporate-gray mb-6">Layanan Lainnya</h3>
                            <ul className="space-y-4">
                                {[
                                    { name: "Tim Pendamping", href: "/tim-pendamping" },
                                    { name: "Statistik Laporan", href: "/statistik-laporan" },
                                    { name: "Kontak Admin", href: "/kontak-admin" }
                                ].map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href} className="text-sm text-gray-600 hover:text-corporate-blue flex items-center justify-between group transition-all">
                                            {link.name}
                                            <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-corporate-gray rounded-3xl p-8 text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-lg font-bold mb-4">Butuh Bantuan?</h3>
                                <p className="text-xs text-gray-300 mb-6 leading-relaxed">
                                    Jika Anda mengalami kesulitan dalam menggunakan platform ini, jangan ragu untuk menghubungi admin kami.
                                </p>
                                <a href="/kontak-admin" className="inline-block bg-corporate-teal text-white px-6 py-2.5 rounded-full text-xs font-bold transition-all hover:bg-teal-600">
                                    Hubungi Admin
                                </a>
                            </div>
                            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-40 h-40 bg-white/5 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Helper Arrow icon not imported globally in this snippet but used in link mapping
function ArrowRight({ className }: { className?: string }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
    );
}
