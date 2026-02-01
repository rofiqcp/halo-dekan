"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";

export function HeroSection() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isMuted, setIsMuted] = useState(true);

    const toggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
            setIsMuted(!isMuted);
        }
    };

    const togglePlay = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
            } else {
                videoRef.current.pause();
            }
        }
    };

    return (
        <section id="home" className="bg-white py-20">
            <div className="container mx-auto px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Founder Message */}
                        <div className="order-1 lg:order-1">
                            <div className="mb-6">
                                <span className="text-corporate-blue font-semibold text-sm uppercase tracking-wide">Sambutan Dekan</span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-bold text-corporate-gray mb-6 leading-tight">
                                Suara Anda berarti
                                <span className="text-corporate-blue"> Solusi Kita Cari Sepenuh Hati</span>
                            </h1>

                            <div className="space-y-4 mb-8 text-gray-600 text-lg leading-relaxed">
                                <p>
                                    Salam hangat kepada seluruh Mahasiswa Vokasi yang saya banggakan. Kami memahami bahwa perjalanan akademik tidak selalu berjalan mulus. Tantangan dapat hadir dalam bentuk kendala akademik maupun non akademik yang memengaruhi kenyamanan dan fokus belajar. Melalui layanan aduan ini, kami mengajak Anda untuk tidak memendam masalah sendirian.
                                </p>
                                <p>
                                    Sampaikan kepada kami, dan insya Allah saya bersama seluruh tim akan mendengarkan dengan empati serta berupaya memberikan solusi terbaik demi kelancaran studi dan kesejahteraan Anda.
                                </p>
                            </div>

                            <div className="border-l-4 border-corporate-blue pl-6 mb-8">
                                <div className="font-bold text-xl text-corporate-gray mb-1">Prof. Dr. Ir. Budiyono, M.Si.</div>
                                <div className="text-corporate-blue font-medium mb-2">Dekan Sekolah Vokasi Universitas Diponegoro</div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    href="/aduan"
                                    className="bg-corporate-blue text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-corporate-accent transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path>
                                    </svg>
                                    Kirim Pengaduan
                                </Link>
                                <Link
                                    href="/check-progress"
                                    className="bg-white text-corporate-blue px-8 py-4 rounded-md font-semibold text-lg border-2 border-corporate-blue hover:bg-corporate-blue hover:text-white transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    Cek Status Laporan
                                </Link>
                            </div>
                        </div>

                        {/* Founder Photo & Video */}
                        <div className="relative mb-8 order-2 lg:order-2">
                            {/* Sound toggle button */}
                            <button
                                onClick={toggleMute}
                                className="absolute top-4 right-4 z-20 p-3 bg-transparent rounded-md"
                            >
                                {isMuted ? (
                                    <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                                    </svg>
                                )}
                            </button>

                            {/* Video */}
                            <video
                                ref={videoRef}
                                onClick={togglePlay}
                                className="cursor-pointer w-full rounded-lg"
                                autoPlay
                                loop
                                muted
                                playsInline
                            >
                                <source src="/videos/video-pak-dekan.webm" type="video/webm" />
                            </video>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
