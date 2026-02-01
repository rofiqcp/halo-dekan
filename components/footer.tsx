import Link from "next/link";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-corporate-gray text-white">
            <div className="container mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {/* Logo dan Deskripsi */}
                    <div>
                        <div className="flex items-center space-x-2 mb-6">
                            <Image
                                src="/images/halodekan.jpeg"
                                alt="Halo Dekan Logo"
                                width={152}
                                height={48}
                                className="w-38 h-12 rounded-md bg-white"
                            />
                        </div>

                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Sistem pengaduan dan layanan akademik terpadu untuk membantu mahasiswa dan dosen
                            dalam menyelesaikan berbagai permasalahan akademik.
                        </p>

                        <div className="flex space-x-4">
                            <Link href="#" target="_blank" rel="noopener noreferrer" className="group">
                                <div className="w-8 h-8 bg-corporate-blue text-white rounded-full flex items-center justify-center hover:bg-corporate-accent transition-all duration-300 transform group-hover:scale-110 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-4 h-4" viewBox="0 0 24 24">
                                        <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24H12.82V14.708h-3.42v-3.62h3.42V8.413c0-3.387 2.066-5.232 5.086-5.232 1.445 0 2.687.107 3.048.155v3.53h-2.09c-1.64 0-1.957.78-1.957 1.924v2.528h3.914l-.51 3.62h-3.404V24h6.676C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z"/>
                                    </svg>
                                </div>
                            </Link>

                            <Link href="#" target="_blank" rel="noopener noreferrer" className="group">
                                <div className="w-8 h-8 bg-corporate-blue text-white rounded-full flex items-center justify-center hover:bg-corporate-accent transition-all duration-300 transform group-hover:scale-110 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-4 h-4" viewBox="0 0 24 24">
                                        <path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.723-.951.564-2.005.974-3.127 1.195-.897-.959-2.178-1.555-3.594-1.555-2.72 0-4.924 2.204-4.924 4.924 0 .39.045.765.127 1.124-4.09-.205-7.719-2.165-10.148-5.144-.425.729-.666 1.577-.666 2.475 0 1.708.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.229-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.317 0-.626-.03-.928-.086.627 1.956 2.444 3.379 4.6 3.419-1.68 1.318-3.809 2.105-6.102 2.105-.396 0-.788-.023-1.175-.069 2.179 1.397 4.768 2.212 7.557 2.212 9.054 0 14-7.496 14-13.986 0-.21-.006-.423-.016-.633.962-.689 1.8-1.56 2.46-2.548l-.047-.02z"/>
                                    </svg>
                                </div>
                            </Link>

                            <Link href="https://wa.me/085887555911?text=Halo" target="_blank" rel="noopener noreferrer" className="group">
                                <div className="w-8 h-8 bg-corporate-blue text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-all duration-300 transform group-hover:scale-110 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-4 h-4" viewBox="0 0 24 24">
                                        <path d="M20.52 3.48A11.85 11.85 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.12.55 4.19 1.6 6.01L0 24l6.22-1.63a11.94 11.94 0 0 0 5.78 1.47h.01c6.63 0 12-5.37 12-12 0-3.19-1.24-6.21-3.48-8.52zM12 21.5c-1.83 0-3.61-.49-5.17-1.41l-.37-.22-3.69.97.99-3.6-.24-.37A9.47 9.47 0 0 1 2.5 12c0-5.25 4.25-9.5 9.5-9.5S21.5 6.75 21.5 12 17.25 21.5 12 21.5zm5.14-7.3c-.28-.14-1.65-.81-1.9-.9s-.44-.14-.62.14c-.18.27-.71.9-.87 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.43-2.25-1.37-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.3.28-.5.09-.18.05-.36-.02-.5-.07-.14-.62-1.48-.85-2.02-.22-.53-.44-.46-.62-.47-.16-.01-.36-.02-.56-.02s-.51.07-.78.36c-.27.29-1.02.99-1.02 2.41s1.04 2.79 1.18 2.98c.14.19 2.06 3.15 5.01 4.42.7.3 1.25.48 1.68.61.71.23 1.36.2 1.87.12.57-.08 1.65-.68 1.88-1.34.23-.66.23-1.22.16-1.34-.07-.12-.25-.19-.53-.33z"/>
                                    </svg>
                                </div>
                            </Link>

                            <Link href="https://instagram.com/@instagram" target="_blank" rel="noopener noreferrer" className="group">
                                <div className="w-8 h-8 bg-corporate-blue text-white rounded-full flex items-center justify-center hover:bg-pink-600 transition-all duration-300 transform group-hover:scale-110 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="w-4 h-4" viewBox="0 0 24 24">
                                        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.88a1.13 1.13 0 1 1-2.25 0 1.13 1.13 0 0 1 2.25 0z"/>
                                    </svg>
                                </div>
                            </Link>

                            <Link href="https://undip.ac.id/" target="_blank" rel="noopener noreferrer" className="group">
                                <div className="w-8 h-8 bg-corporate-blue text-white rounded-md flex items-center justify-center hover:bg-corporate-accent transition-all duration-300 transform group-hover:scale-110 cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Menu Utama */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Menu Utama</h3>
                        <ul className="space-y-3 text-gray-300">
                            <li><Link href="/" className="hover:text-white transition-colors">Beranda</Link></li>
                            <li><Link href="/informasi-panduan" className="hover:text-white transition-colors">Informasi & Panduan</Link></li>
                            <li><Link href="/tim-pendamping" className="hover:text-white transition-colors">Tim Pendamping</Link></li>
                            <li><Link href="/statistik-laporan" className="hover:text-white transition-colors">Statistik & Laporan</Link></li>
                            <li><Link href="/kontak-admin" className="hover:text-white transition-colors">Kontak Admin</Link></li>
                            <li><Link href="/aduan" className="hover:text-white transition-colors">Ajukan Aduan</Link></li>
                        </ul>
                    </div>

                    {/* Hubungi Kami */}
                    <div>
                        <h3 className="text-lg font-bold mb-6">Hubungi Kami</h3>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex gap-2">
                                <span>📍</span>
                                <span>semarang</span>
                            </li>
                            <li className="flex gap-2">
                                <span>📱</span>
                                <span>WhatsApp: 085887555911</span>
                            </li>
                            <li className="flex gap-2">
                                <span>📧</span>
                                <span>halodekansv@live.undip.ac.id</span>
                            </li>
                            <li className="flex gap-2">
                                <span>⏰</span>
                                <span>Senin - Jumat: 07:30-17:00</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-600 pt-8 text-center text-gray-400">
                    <p>© 2026 Halo Dekan. Semua Hak Dilindungi.</p>
                </div>
            </div>
        </footer>
    );
}
