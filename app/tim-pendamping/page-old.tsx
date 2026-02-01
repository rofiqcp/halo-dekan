import React from "react";
import Image from "next/image";
import { Users, Mail, BadgeCheck } from "lucide-react";

const team = [
    {
        name: "Dr. Ir. Budiyono, M.Si.",
        role: "Dekan Sekolah Vokasi",
        dept: "Manajemen",
        image: "/images/dekan.jpg"
    },
    {
        name: "Dr. Ida Hayu Dwivina, M.Hum.",
        role: "Wakil Dekan I",
        dept: "Akademik & Kemahasiswaan",
        image: "/images/dekan.jpg"
    },
    {
        name: "Dr. Eng. Vitus Dwi Yunianto",
        role: "Wakil Dekan II",
        dept: "Sumber Daya",
        image: "/images/dekan.jpg"
    },
    {
        name: "Tim Penjaminan Mutu",
        role: "Unit Penjaminan Mutu",
        dept: "Sekolah Vokasi",
        image: "/images/dekan.jpg"
    }
];

export default function TeamPage() {
    return (
        <div className="w-full">
            {/* Page Header */}
            <div className="bg-corporate-gray text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-corporate-blue/20" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-4 border border-white/20">
                        <Users className="w-4 h-4" />
                        Personalia
                    </div>
                    <h1 className="text-4xl font-extrabold mb-4">Tim Pendamping</h1>
                    <p className="text-gray-300 max-w-2xl leading-relaxed">
                        Tim profesional yang berdedikasi untuk menangani setiap aspirasi dan memastikan kualitas
                        pelayanan di Sekolah Vokasi Universitas Diponegoro tetap terjaga.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-2xl font-bold text-corporate-gray">Struktur Penanganan Aduan</h2>
                    <div className="w-16 h-1 bg-corporate-teal mx-auto mt-4" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {team.map((member, i) => (
                        <div key={i} className="group">
                            <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-500 hover:shadow-xl hover:-translate-y-2">
                                <div className="aspect-[4/5] relative bg-gray-100 overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-300 italic text-xs">
                                        Photo Placeholder
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-corporate-gray/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                        <button className="bg-white p-2 rounded-full text-corporate-blue hover:bg-corporate-blue hover:text-white transition-colors shadow-lg">
                                            <Mail className="w-4 h-4" />
                                        </button>
                                        <button className="bg-white p-2 rounded-full text-corporate-blue hover:bg-corporate-blue hover:text-white transition-colors shadow-lg">
                                            <BadgeCheck className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="font-bold text-corporate-gray text-lg group-hover:text-corporate-blue transition-colors">
                                        {member.name}
                                    </h3>
                                    <p className="text-corporate-teal text-xs font-bold uppercase tracking-widest mt-1 mb-3">
                                        {member.role}
                                    </p>
                                    <p className="text-gray-400 text-[10px] font-medium border-t border-gray-50 pt-3">
                                        {member.dept}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 p-12 bg-blue-50 rounded-[3rem] border border-blue-100 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-2xl font-bold text-corporate-blue mb-4">Ingin Bergabung atau Menjadi Mitra?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mb-8 leading-relaxed">
                            Kami membuka kesempatan bagi unit-unit kerja di lingkungan UNDIP untuk berkolaborasi dalam meningkatkan
                            sistem penanganan keluhan pelanggan.
                        </p>
                        <a href="/kontak-admin" className="inline-flex items-center gap-2 bg-corporate-blue text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-900 transition-all">
                            Hubungi Kerjasama
                        </a>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                </div>
            </div>
        </div>
    );
}
