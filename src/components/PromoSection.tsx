export default function PromoSection() {
    return (
        <section className="py-20 bg-brandNavy text-white" id="promo">
            <div className="max-w-custom mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Promo Spesial Bulan Ini!</h2>
                        <p className="text-gray-400 mb-8">
                            Jangan lewatkan kesempatan untuk mendapatkan penglihatan terbaik
                            dengan harga lebih hemat.
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                <span className="text-4xl font-bold text-brandYellow">FREE</span>
                                <p className="font-medium text-lg">
                                    Pemeriksaan Mata (Computerized)
                                </p>
                            </div>
                            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10">
                                <span className="text-4xl font-bold text-brandYellow">20%</span>
                                <p className="font-medium text-lg">Diskon Semua Jenis Lensa</p>
                            </div>
                        </div>
                        <a
                            className="mt-8 inline-block bg-brandYellow text-brandNavy px-10 py-4 rounded-xl font-bold hover:bg-yellow-400 transition"
                            href="https://wa.me/628123456789?text=Saya%20ingin%20klaim%20promo%20optik"
                        >
                            Klaim Promo via WA
                        </a>
                    </div>
                    <div className="relative flex justify-center">
                        <div className="absolute inset-0 bg-brandYellow rounded-full blur-[100px] opacity-20"></div>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            alt="Promo Image"
                            className="relative z-10 w-72 h-72 md:w-96 md:h-96 object-contain"
                            src="/promo.png"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
