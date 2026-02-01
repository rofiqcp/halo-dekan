"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, MapPin, MessageSquare, Paperclip, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = ["Identitas", "Lokasi & Waktu", "Isi Aduan", "Konfirmasi"];

export default function ComplaintPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState({
        name: "",
        nim: "",
        email: "",
        phone: "",
        location: "",
        date: "",
        subject: "",
        description: "",
        isAnonymous: false,
    });

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

    const contentVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-extrabold text-corporate-gray mb-3 italic uppercase tracking-tight">Formulir Pengaduan</h1>
                    <p className="text-gray-500 font-medium">Sampaikan aspirasi Anda untuk Vokasi yang lebih baik.</p>
                </div>

                {/* Stepper */}
                <div className="mb-12 relative">
                    <div className="flex justify-between items-center">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center relative z-10 basis-1/4">
                                <div
                                    className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 font-bold text-sm shadow-sm border-2",
                                        currentStep === index ? "bg-corporate-blue text-white border-corporate-blue scale-110 shadow-blue-200" :
                                            currentStep > index ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-gray-400 border-gray-100"
                                    )}
                                >
                                    {currentStep > index ? <CheckCircle2 className="w-6 h-6" /> : index + 1}
                                </div>
                                <span className={cn(
                                    "mt-3 text-[10px] font-extrabold uppercase tracking-widest hidden sm:block",
                                    currentStep === index ? "text-corporate-blue" : "text-gray-400"
                                )}>
                                    {step}
                                </span>

                                {/* Line connector */}
                                {index < steps.length - 1 && (
                                    <div className="absolute top-6 left-1/2 w-full h-[2px] bg-gray-100 -z-10" />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-gray-100 p-8 sm:p-12 overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            variants={contentVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            transition={{ duration: 0.3 }}
                        >
                            {currentStep === 0 && (
                                <div className="space-y-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <User className="w-6 h-6 text-corporate-blue" />
                                        <h2 className="text-xl font-bold text-corporate-gray">Identitas Pelapor</h2>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Nama Lengkap</label>
                                            <input type="text" className="form-input-vokasi" placeholder="Nama sesuai KTP/KTM" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">NIM / NIP</label>
                                            <input type="text" className="form-input-vokasi" placeholder="Nomor Induk Mahasiswa/Pegawai" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Email</label>
                                            <input type="email" className="form-input-vokasi" placeholder="email@students.undip.ac.id" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Nomor WhatsApp</label>
                                            <input type="text" className="form-input-vokasi" placeholder="0812xxxxxxx" />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 bg-blue-50 p-4 rounded-2xl border border-blue-100">
                                        <AlertCircle className="w-5 h-5 text-corporate-blue shrink-0" />
                                        <p className="text-[10px] text-blue-800 leading-relaxed font-medium">
                                            Identitas Anda akan kami rahasiakan. Anda juga dapat memilih opsi anonim pada tahap akhir.
                                        </p>
                                    </div>
                                </div>
                            )}

                            {currentStep === 1 && (
                                <div className="space-y-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <MapPin className="w-6 h-6 text-corporate-blue" />
                                        <h2 className="text-xl font-bold text-corporate-gray">Lokasi & Waktu Kejadian</h2>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Lokasi Kejadian</label>
                                            <input type="text" className="form-input-vokasi" placeholder="Contoh: Gedung Laboratorium Terpadu SV" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Waktu Kejadian</label>
                                            <input type="date" className="form-input-vokasi" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {currentStep === 2 && (
                                <div className="space-y-8">
                                    <div className="flex items-center gap-3 mb-4">
                                        <MessageSquare className="w-6 h-6 text-corporate-blue" />
                                        <h2 className="text-xl font-bold text-corporate-gray">Isi Pengaduan</h2>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Subjek Aduan</label>
                                            <select className="form-input-vokasi appearance-none pr-10">
                                                <option>Pilih Kategori...</option>
                                                <option>Layanan Akademik</option>
                                                <option>Fasilitas & Infrastruktur</option>
                                                <option>Kemahasiswaan</option>
                                                <option>Keuangan & UKT</option>
                                                <option>Lainnya</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Deskripsi Lengkap</label>
                                            <textarea rows={6} className="form-input-vokasi resize-none" placeholder="Tuliskan kronologi kejadian atau rincian aspirasi Anda secara mendetail..."></textarea>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center justify-between">
                                                Lampiran (Opsional)
                                                <span className="text-[8px] italic font-normal text-gray-400 uppercase">PDF, JPG, PNG Max 5MB</span>
                                            </label>
                                            <div className="border-2 border-dashed border-gray-100 rounded-2xl p-8 text-center hover:border-corporate-blue transition-all group cursor-pointer bg-gray-50 hover:bg-white">
                                                <Paperclip className="w-8 h-8 text-gray-300 mx-auto mb-3 group-hover:text-corporate-blue" />
                                                <p className="text-xs text-gray-400 font-bold group-hover:text-corporate-blue transition-colors">Klik atau seret file ke sini</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {currentStep === 3 && (
                                <div className="space-y-10 text-center py-6">
                                    <div className="w-20 h-20 bg-blue-50 text-corporate-blue rounded-full flex items-center justify-center mx-auto mb-6">
                                        <AlertCircle className="w-10 h-10" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-black text-corporate-gray mb-4">Konfirmasi Akhir</h2>
                                        <p className="text-gray-500 text-sm leading-relaxed max-w-lg mx-auto">
                                            Silakan periksa kembali data laporan Anda. Dengan menekan tombol kirim, Anda menyetujui bahwa
                                            laporan ini dibuat dengan sebenar-benarnya tanpa unsur fitnah.
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-center gap-4 bg-gray-50 p-6 rounded-3xl max-w-md mx-auto">
                                        <input type="checkbox" id="anon" className="w-5 h-5 rounded-lg border-gray-200 text-corporate-blue focus:ring-corporate-blue" />
                                        <label htmlFor="anon" className="text-sm font-bold text-corporate-gray cursor-pointer">Kirim sebagai Anonim (Tanpa Nama)</label>
                                    </div>

                                    <button className="w-full sm:w-64 bg-emerald-500 text-white py-4 rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:bg-emerald-600 transition-all flex items-center justify-center gap-3 mx-auto mt-8">
                                        Kirim Laporan
                                        <Send className="w-5 h-5" />
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="mt-12 pt-8 border-t border-gray-50 flex justify-between items-center">
                        <button
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            className={cn(
                                "px-8 py-3 rounded-full font-bold text-sm transition-all",
                                currentStep === 0 ? "text-gray-200 cursor-not-allowed" : "text-gray-500 hover:bg-gray-100"
                            )}
                        >
                            Kembali
                        </button>
                        {currentStep < steps.length - 1 && (
                            <button
                                onClick={nextStep}
                                className="bg-corporate-blue text-white px-10 py-3 rounded-full font-bold text-sm shadow-lg hover:bg-blue-900 transition-all"
                            >
                                Lanjut
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
        .form-input-vokasi {
          width: 100%;
          background-color: #f9fafb;
          border: 2px solid #f3f4f6;
          border-radius: 1.25rem;
          padding: 1rem 1.25rem;
          font-size: 0.875rem;
          font-weight: 500;
          outline: none;
          transition: all 0.2s ease;
        }
        .form-input-vokasi:focus {
          border-color: #1e3a8a;
          background-color: white;
          box-shadow: 0 10px 15px -3px rgba(30, 58, 138, 0.05);
        }
      `}</style>
        </div>
    );
}
