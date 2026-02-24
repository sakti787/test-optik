export default function WhyChooseUs() {
    return (
        <section className="py-20">
            <div className="max-w-custom mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-bold mb-8">Kenapa Pilih Kami?</h2>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-start gap-4">
                                <div className="mt-1 w-6 h-6 bg-brandYellow/20 text-brandYellow rounded-full flex items-center justify-center flex-shrink-0">
                                    ✓
                                </div>
                                <p className="text-gray-700">
                                    <strong>Pelayanan Ramah:</strong> Konsultasi nyaman dengan staf
                                    berpengalaman.
                                </p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="mt-1 w-6 h-6 bg-brandYellow/20 text-brandYellow rounded-full flex items-center justify-center flex-shrink-0">
                                    ✓
                                </div>
                                <p className="text-gray-700">
                                    <strong>Koleksi Lengkap:</strong> Ratusan pilihan frame gaya
                                    terbaru &amp; klasik.
                                </p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="mt-1 w-6 h-6 bg-brandYellow/20 text-brandYellow rounded-full flex items-center justify-center flex-shrink-0">
                                    ✓
                                </div>
                                <p className="text-gray-700">
                                    <strong>Proses Cepat:</strong> Beberapa jenis lensa bisa selesai
                                    dalam 30 menit.
                                </p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="mt-1 w-6 h-6 bg-brandYellow/20 text-brandYellow rounded-full flex items-center justify-center flex-shrink-0">
                                    ✓
                                </div>
                                <p className="text-gray-700">
                                    <strong>Harga Transparan:</strong> Tidak ada biaya tersembunyi,
                                    semua jujur.
                                </p>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="mt-1 w-6 h-6 bg-brandYellow/20 text-brandYellow rounded-full flex items-center justify-center flex-shrink-0">
                                    ✓
                                </div>
                                <p className="text-gray-700">
                                    <strong>Garansi Produk:</strong> Jaminan kualitas lensa dan
                                    servis purna jual.
                                </p>
                            </li>
                        </ul>
                        <div className="inline-flex items-center gap-2 bg-brandNavy text-white px-4 py-2 rounded-full text-sm">
                            <span className="text-brandYellow">★★★★★</span>
                            <span>Rating 4.8/5 dari 500+ Ulasan</span>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            alt="Ahli Optik"
                            className="rounded-3xl"
                            src="/layanan-kami.png"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
