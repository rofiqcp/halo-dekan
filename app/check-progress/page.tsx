"use client";

import React from "react";
import { Search, Loader2, ClipboardCheck } from "lucide-react";

export default function CheckProgressPage() {
    return (
        <div className="w-full">
            <div className="bg-corporate-blue text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold mb-4 uppercase italic">Cek Status Laporan</h1>
                    <p className="text-blue-100 max-w-2xl mx-auto">
                        Gunakan nomor tiket yang Anda dapatkan setelah mengirimkan aduan untuk memantau status perkembangan laporan.
                    </p>
                </div>
            </div>

            <div className="max-w-xl mx-auto px-4 py-20">
                <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-50 p-10">
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-1">Nomor Tiket / ID Aduan</label>
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="Contoh: SV-1024-XXXX"
                                    className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:ring-4 focus:ring-blue-50 focus:border-corporate-blue transition-all"
                                />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-corporate-blue transition-colors">
                                    <Search className="w-5 h-5" />
                                </div>
                            </div>
                        </div>

                        <button className="w-full bg-corporate-blue text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-blue-900 transition-all flex items-center justify-center gap-3">
                            Cek Progress
                            <Search className="w-4 h-4" />
                        </button>

                        <div className="pt-8 border-t border-gray-50 text-center">
                            <p className="text-xs text-gray-400 font-medium">Lupa nomor tiket? Silakan cek email Anda atau hubungi admin.</p>
                        </div>
                    </div>
                </div>

                {/* Status Preview Placeholder */}
                <div className="mt-12 space-y-4 opacity-30 animate-pulse pointer-events-none">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-xl" />
                        <div className="flex-grow space-y-2">
                            <div className="w-24 h-3 bg-gray-100 rounded" />
                            <div className="w-48 h-2 bg-gray-100 rounded" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
