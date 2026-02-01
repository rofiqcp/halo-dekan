import React from "react";
import Image from "next/image";

export default function TeamPage() {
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
                                &quot;Saya Tidak Bekerja Sendiri, Ini Tim Hebat di Balik Layar.&quot;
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

            {/* Leadership Section */}
            <div className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-corporate-gray mb-4">Tim Kepemimpinan</h2>
                        <p className="text-gray-600">Pimpinan yang berpengalaman dalam bidang pendidikan dan teknologi</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {[
                            { title: "Wakil Dekan I", placeholder: "WD%20I" },
                            { title: "Wakil Dekan II", placeholder: "WD%20II" },
                            { title: "Ketua Prodi", placeholder: "KP" },
                            { title: "Tim Humas & Admin", placeholder: "HUMAS" },
                            { title: "BKM & Konselor", placeholder: "BK" },
                            { title: "Manajer", placeholder: "Manajer" },
                            { title: "Ormawa", placeholder: "ORM" }
                        ].map((member, i) => (
                            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                                <div className="aspect-[4/3] bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                                    <Image
                                        src={`https://placehold.co/120x120?text=${member.placeholder}&bg=1e3a8a&color=ffffff`}
                                        alt={member.title}
                                        width={300}
                                        height={250}
                                        className="w-full h-full object-cover"
                                        unoptimized
                                    />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="font-bold text-corporate-gray text-lg">{member.title}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Operating Hours Section */}
            <div className="bg-white py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-corporate-gray mb-4">Jam Operasional Tim</h2>
                        <p className="text-gray-600">Waktu ketika tim kami siap melayani Anda</p>
                    </div>

                    <div className="bg-gradient-to-br from-corporate-blue to-blue-900 rounded-3xl p-12 text-white">
                        <h3 className="text-2xl font-bold mb-8">Jam Kerja Regular</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                { day: "Senin - Jumat", hours: "07:30 - 16:30" },
                                { day: "Sabtu", hours: "08:00 - 12:00" },
                                { day: "Minggu", hours: "Online" }
                            ].map((schedule, i) => (
                                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                    <p className="font-bold text-lg mb-2">{schedule.day}</p>
                                    <p className="text-blue-100">{schedule.hours}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
