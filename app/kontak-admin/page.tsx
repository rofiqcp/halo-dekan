import React from "react";
import Image from "next/image";
import { MessageCircle, Mail, Instagram } from "lucide-react";

export default function ContactPage() {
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
                                &quot;Jika Ada Kendala Teknis, Hubungi Saya.&quot;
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

            {/* Contact Methods Section */}
            <div className="bg-gray-50 py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-corporate-gray mb-4">Cara Menghubungi Kami</h2>
                        <p className="text-gray-600">Pilih metode komunikasi yang paling sesuai dengan kebutuhan Anda</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {/* WhatsApp */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <MessageCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-bold text-corporate-gray mb-3">WhatsApp</h3>
                            <p className="text-gray-600 mb-6 text-sm">Respon cepat untuk urgent matters</p>
                            <a href="https://wa.me/085887555911?text=Halo, saya perlu bantuan admin" className="inline-block bg-green-600 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-green-700 transition-colors">
                                Chat Sekarang
                            </a>
                        </div>

                        {/* Email */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Mail className="w-8 h-8 text-corporate-blue" />
                            </div>
                            <h3 className="text-xl font-bold text-corporate-gray mb-3">Email</h3>
                            <p className="text-gray-600 mb-6 text-sm">Untuk pertanyaan detail & formal</p>
                            <a href="mailto:halodekansv@live.undip.ac.id" className="inline-block bg-corporate-blue text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-blue-900 transition-colors">
                                Kirim Email
                            </a>
                        </div>

                        {/* Instagram */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Instagram className="w-8 h-8 text-pink-600" />
                            </div>
                            <h3 className="text-xl font-bold text-corporate-gray mb-3">Instagram</h3>
                            <p className="text-gray-600 mb-6 text-sm">Ikuti dan DM kami untuk update & bantuan cepat</p>
                            <a href="https://instagram.com/@instagram" className="inline-block bg-pink-600 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-pink-700 transition-colors">
                                @ @instagram
                            </a>
                        </div>
                    </div>

                    {/* Call to Action Section */}
                    <div className="bg-gradient-to-r from-corporate-blue to-blue-900 rounded-3xl p-12 text-white text-center">
                        <h2 className="text-2xl font-bold mb-4">Hubungi Dekan</h2>
                        <a href="https://wa.me/085887555911?text=Halo admin, saya butuh bantuan" className="inline-block bg-white text-corporate-blue px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                            WhatsApp Halo Dekan
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
