import React from "react";
import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="w-full">
            <div className="bg-corporate-gray text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold mb-4">Kontak Admin</h1>
                    <p className="text-gray-400 max-w-2xl">
                        Kami siap membantu Anda. Silakan hubungi kami melalui saluran komunikasi resmi di bawah ini.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Details */}
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-2xl font-bold text-corporate-gray mb-8">Informasi Kontak</h2>
                            <div className="space-y-6">
                                {[
                                    { icon: MapPin, title: "Alamat Kantor", detail: "Gedung Dekanat Sekolah Vokasi, Jl. Prof. Soedarto, SH, Tembalang, Semarang." },
                                    { icon: Phone, title: "Telepon / Fax", detail: "(024) 7471379 / 7460053" },
                                    { icon: Mail, title: "Email Resmi", detail: "sv@live.undip.ac.id" },
                                    { icon: Clock, title: "Jam Operasional", detail: "Senin - Jumat: 08.00 - 16.00 WIB" }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="bg-blue-50 p-4 rounded-2xl group-hover:bg-corporate-blue group-hover:text-white transition-all text-corporate-blue">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-corporate-gray text-sm mb-1">{item.title}</h3>
                                            <p className="text-gray-500 text-sm leading-relaxed">{item.detail}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-teal-50 p-8 rounded-[2.5rem] border border-teal-100 flex items-center justify-between gap-6">
                            <div>
                                <h3 className="font-bold text-teal-800 text-lg mb-2 flex items-center gap-2">
                                    <MessageCircle className="w-5 h-5" />
                                    Layanan WhatsApp
                                </h3>
                                <p className="text-teal-600 text-xs font-medium">Respon cepat melalui admin WhatsApp resmi Sekolah Vokasi.</p>
                            </div>
                            <a href="#" className="bg-teal-600 text-white px-6 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-teal-700 transition-all shrink-0">
                                Hubungi WA
                            </a>
                        </div>
                    </div>

                    {/* Contact Form Placeholder */}
                    <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-xl relative overflow-hidden">
                        <h2 className="text-2xl font-bold text-corporate-gray mb-8">Kirim Pesan Langsung</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Nama Lengkap</label>
                                    <input type="text" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-corporate-blue/20 transition-all font-medium" placeholder="Contoh: Budi Santoso" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Email</label>
                                    <input type="email" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-corporate-blue/20 transition-all font-medium" placeholder="email@contoh.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Subjek</label>
                                <input type="text" className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-corporate-blue/20 transition-all font-medium" placeholder="Tujuan pesan Anda" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Pesan</label>
                                <textarea rows={4} className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-corporate-blue/20 transition-all font-medium resize-none" placeholder="Tuliskan pesan Anda di sini..."></textarea>
                            </div>
                            <button className="w-full bg-corporate-blue text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-blue-900 transition-all flex items-center justify-center gap-2 group">
                                Kirim Pesan
                                <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
