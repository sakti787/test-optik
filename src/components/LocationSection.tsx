export default function LocationSection() {
    return (
        <section className="py-20" id="lokasi">
            <div className="max-w-custom mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold">Kunjungi Outlet Kami</h2>
                    <div className="space-y-4">
                        <div className="flex gap-4">
                            <div className="w-6 h-6 text-brandYellow flex-shrink-0">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                            </div>
                            <p className="text-gray-700">
                                Jl. Slamet Riyadi 312, Banaran, Pabelan, Kartasura, Sukoharjo, Jawa Tengah 57169
                            </p>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-6 h-6 text-brandYellow flex-shrink-0">
                                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <p className="text-gray-700">
                                Senin - Sabtu: 09.00 - 20.00 <br /> Minggu: 10.00 - 18.00
                            </p>
                        </div>
                    </div>
                    <a
                        className="inline-block bg-brandNavy text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
                        href="https://www.google.com/maps/place/Jl.+Slamet+Riyadi+312,+Banaran,+Pabelan,+Kec.+Kartasura,+Kabupaten+Sukoharjo,+Jawa+Tengah+57169/@-7.5631027,110.7604062,19z/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Buka di Google Maps
                    </a>
                </div>
                <div className="bg-gray-100 rounded-2xl overflow-hidden h-96 border-4 border-white shadow-xl relative">
                    <iframe
                        src="https://maps.google.com/maps?q=Jl.%20Slamet%20Riyadi%20312,%20Banaran,%20Pabelan,%20Kec.%20Kartasura,%20Kabupaten%20Sukoharjo,%20Jawa%20Tengah%2057169&t=&z=17&ie=UTF8&iwloc=&output=embed"
                        className="absolute top-0 left-0 w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Lokasi Outlet Optik"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
