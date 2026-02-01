import React from "react";
import Image from "next/image";
import { BarChart3, PieChart, Activity, TrendingUp } from "lucide-react";

export default function StatisticsPage() {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <div className="bg-white py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-corporate-blue rounded-[2.5rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between min-h-[400px]">
                        {/* Text Content */}
                        <div className="relative z-10 w-full lg:w-1/2 text-white mb-8 lg:mb-0">
                            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
                                Halo Dekan
                            </h1>
                            <p className="text-xl sm:text-2xl font-light italic mb-4">
                                &quot;Sebagai bentuk pertanggungjawaban saya kepada seluruh mahasiswa, inilah ringkasan penanganan laporan yang telah kami tangani bersama.&quot;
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

            {/* Statistics Section */}
            <div className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-corporate-gray mb-4">Statistik Utama</h2>
                        <p className="text-gray-600">Ringkasan performa dan pencapaian sistem Halo Dekan</p>
                    </div>
                {/* KPI Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
                    {[
                        { label: "Total Aduan", value: "143", sub: "Sejak diluncurkan", icon: Activity, color: "text-blue-500" },
                        { label: "Aduan Selesai", value: "19", sub: "13.3% tingkat penyelesaian", icon: TrendingUp, color: "text-emerald-500" },
                        { label: "Dalam Proses", value: "124", sub: "Sedang ditangani", icon: Activity, color: "text-amber-500" },
                        { label: "Avg Response Time", value: "0h", sub: "Rata-rata respon", icon: Activity, color: "text-corporate-blue" }
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                            <stat.icon className={`w-8 h-8 ${stat.color} mb-4`} />
                            <div className="text-3xl font-black text-corporate-gray">{stat.value}</div>
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{stat.label}</div>
                            <div className="text-[10px] text-gray-400 mt-2">{stat.sub}</div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Chart Placeholder 1 */}
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-corporate-gray flex items-center gap-2">
                                <PieChart className="w-5 h-5 text-corporate-teal" />
                                Distribusi Kategori Aduan
                            </h3>
                        </div>
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-2xl relative overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-40 h-40 rounded-full border-[15px] border-blue-500 border-r-teal-500 border-b-amber-500" />
                            </div>
                            <div className="z-10 text-center">
                                <p className="text-xs font-bold text-gray-400 uppercase">Visual</p>
                                <p className="text-[10px] text-gray-400 italic">Chart Simulation</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4 mt-8">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500" />
                                <span className="text-[10px] text-gray-500">Akademik (45%)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-teal-500" />
                                <span className="text-[10px] text-gray-500">Fasilitas (35%)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-amber-500" />
                                <span className="text-[10px] text-gray-500">Lainnya (20%)</span>
                            </div>
                        </div>
                    </div>

                    {/* Chart Placeholder 2 */}
                    <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="font-bold text-corporate-gray flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-corporate-blue" />
                                Tren Aduan Bulanan
                            </h3>
                        </div>
                        <div className="h-64 flex items-end justify-between px-4 bg-gray-50 rounded-2xl pt-8">
                            {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                                <div key={i} className="w-8 bg-corporate-blue rounded-t-lg transition-all hover:bg-corporate-teal" style={{ height: `${h}%` }} />
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 px-2 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span><span>Jul</span>
                        </div>
                    </div>
                </div>

                {/* Statistik Detail */}
                <div className="mt-16">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-corporate-gray">Statistik Detail</h2>
                        <p className="text-gray-600">Analisis mendalam performa sistem</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-corporate-gray mb-6">Metrik Performa</h3>
                            <div className="space-y-4">
                                {[
                                    { label: "Tingkat Penyelesaian", value: "13.3%" },
                                    { label: "Response Time < 24h", value: "100%" },
                                    { label: "Penyelesaian < 7 hari", value: "42.1%" },
                                ].map((metric, i) => (
                                    <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                                        <span className="text-sm text-gray-600">{metric.label}</span>
                                        <span className="font-bold text-corporate-blue">{metric.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-corporate-gray mb-6">Ringkasan Bulan Ini</h3>
                            <div className="space-y-4">
                                {[
                                    { label: "Aduan Masuk", value: "0", sub: "February 2026" },
                                    { label: "Diselesaikan Bulan ini", value: "0", sub: "" },
                                    { label: "Dalam Proses Saat ini", value: "124", sub: "" },
                                    { label: "Rata-rata Penyelesaian", value: "0", sub: "Hari kerja" },
                                ].map((metric, i) => (
                                    <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                                        <div>
                                            <div className="text-sm text-gray-600">{metric.label}</div>
                                            {metric.sub ? <div className="text-xs text-gray-400">{metric.sub}</div> : null}
                                        </div>
                                        <span className="font-bold text-corporate-blue">{metric.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity Table */}
                <div className="mt-16 bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-8 border-b border-gray-50">
                        <h3 className="font-bold text-corporate-gray">Laporan Terbaru</h3>
                        <p className="text-sm text-gray-500 mt-1">Status aduan yang telah diselesaikan (anonymized)</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-50 text-[10px] uppercase font-bold text-gray-400 tracking-widest leading-none">
                                    <th className="px-8 py-5">Kategori</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5">Tanggal</th>
                                    <th className="px-8 py-5">Durasi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 text-sm">
                                {[
                                    { cat: "Non Akademik", status: "Proses", date: "27 Jan 2026", durasi: "-", sColor: "text-amber-600 bg-amber-50" },
                                    { cat: "Akademik", status: "Selesai", date: "19 Jan 2026", durasi: "0h", sColor: "text-emerald-500 bg-emerald-50" },
                                    { cat: "Akademik", status: "Diteruskan", date: "16 Jan 2026", durasi: "-", sColor: "text-blue-500 bg-blue-50" },
                                    { cat: "Akademik", status: "Diteruskan", date: "07 Jan 2026", durasi: "-", sColor: "text-blue-500 bg-blue-50" },
                                    { cat: "Akademik", status: "Diteruskan", date: "07 Jan 2026", durasi: "-", sColor: "text-blue-500 bg-blue-50" },
                                    { cat: "Akademik", status: "Diteruskan", date: "06 Jan 2026", durasi: "-", sColor: "text-blue-500 bg-blue-50" },
                                    { cat: "Non Akademik", status: "Selesai", date: "02 Jan 2026", durasi: "0h", sColor: "text-emerald-500 bg-emerald-50" },
                                    { cat: "Akademik", status: "Diteruskan", date: "31 Dec 2025", durasi: "-", sColor: "text-blue-500 bg-blue-50" },
                                    { cat: "Non Akademik", status: "Selesai", date: "31 Dec 2025", durasi: "0h", sColor: "text-emerald-500 bg-emerald-50" },
                                    { cat: "Non Akademik", status: "Proses", date: "31 Dec 2025", durasi: "-", sColor: "text-amber-600 bg-amber-50" },
                                ].map((row, i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-8 py-5 text-gray-600">{row.cat}</td>
                                        <td className="px-8 py-5">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${row.sColor}`}>
                                                {row.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-5 text-gray-400">{row.date}</td>
                                        <td className="px-8 py-5 text-gray-400">{row.durasi}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-16 bg-gradient-to-r from-corporate-blue to-blue-900 rounded-3xl p-12 text-white text-center">
                    <h2 className="text-2xl font-bold mb-4">Transparansi adalah Komitmen Kami</h2>
                    <p className="mb-8 text-blue-100">Data ini dipublikasikan untuk memastikan akuntabilitas dan terus meningkatkan kualitas pelayanan kami.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/aduan" className="bg-white text-corporate-blue px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                            Ajukan Aduan
                        </a>
                        <a href="/check-progress" className="bg-white/10 text-white px-8 py-3 rounded-full font-bold border border-white/20 hover:bg-white/20 transition-colors">
                            Cek Progress
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
