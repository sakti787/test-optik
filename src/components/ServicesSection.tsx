export default function ServicesSection() {
    return (
        <section className="py-20 bg-slate-50" id="layanan">
            <div className="max-w-custom mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Layanan Unggulan Kami</h2>
                    <div className="w-20 h-1 bg-brandYellow mx-auto"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Pemeriksaan Mata */}
                    <div className="bg-white p-8 rounded-xl shadow-sm card-hover border border-gray-100">
                        <div className="w-12 h-12 bg-brandNavy/5 rounded-lg flex items-center justify-center mb-6 text-brandNavy">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Pemeriksaan Mata</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Cek kesehatan mata menggunakan alat komputerisasi modern oleh
                            tenaga ahli profesional.
                        </p>
                    </div>
                    {/* Ganti Lensa */}
                    <div className="bg-white p-8 rounded-xl shadow-sm card-hover border border-gray-100">
                        <div className="w-12 h-12 bg-brandNavy/5 rounded-lg flex items-center justify-center mb-6 text-brandNavy">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Ganti Lensa</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Tersedia berbagai jenis lensa mulai dari Single Vision, Bifokal,
                            hingga Progresif berkualitas.
                        </p>
                    </div>
                    {/* Frame Dewasa & Anak */}
                    <div className="bg-white p-8 rounded-xl shadow-sm card-hover border border-gray-100">
                        <div className="w-12 h-12 bg-brandNavy/5 rounded-lg flex items-center justify-center mb-6 text-brandNavy">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Frame Dewasa &amp; Anak</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Koleksi frame tren terbaru untuk segala usia dengan bahan yang
                            ringan dan tahan lama.
                        </p>
                    </div>
                    {/* Anti Blue Light */}
                    <div className="bg-white p-8 rounded-xl shadow-sm card-hover border border-gray-100">
                        <div className="w-12 h-12 bg-brandNavy/5 rounded-lg flex items-center justify-center mb-6 text-brandNavy">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Anti Blue Light</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Lindungi mata Anda dari radiasi layar digital dengan lensa anti
                            radiasi sinar biru (Blueray).
                        </p>
                    </div>
                    {/* Perbaikan */}
                    <div className="bg-white p-8 rounded-xl shadow-sm card-hover border border-gray-100">
                        <div className="w-12 h-12 bg-brandNavy/5 rounded-lg flex items-center justify-center mb-6 text-brandNavy">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Perbaikan Kacamata</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Servis ringan seperti ganti nose pad, baut, hingga penyetelan
                            ulang posisi kacamata.
                        </p>
                    </div>
                    {/* Konsultasi */}
                    <div className="bg-white p-8 rounded-xl shadow-sm card-hover border border-gray-100">
                        <div className="w-12 h-12 bg-brandNavy/5 rounded-lg flex items-center justify-center mb-6 text-brandNavy">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold mb-3">Konsultasi Gratis</h3>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            Diskusikan kebutuhan penglihatan Anda secara personal dengan tim
                            ahli kami.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
