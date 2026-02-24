export default function FeaturedProducts() {
    return (
        <section className="py-20" id="produk">
            <div className="max-w-custom mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold mb-12">Produk Unggulan</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Product Card 1 */}
                    <div className="group overflow-hidden rounded-xl border border-gray-200">
                        <div className="overflow-hidden bg-gray-100 aspect-video">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                alt="Frame Premium"
                                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                src="/produk1.png"
                            />
                        </div>
                        <div className="p-6 text-left">
                            <h4 className="font-bold text-lg mb-2">Frame Premium</h4>
                            <p className="text-sm text-gray-500 mb-6">
                                Material titanium dan asetat ringan yang nyaman dipakai
                                sepanjang hari.
                            </p>
                            <a
                                className="inline-block w-full py-2 bg-brandYellow text-brandNavy font-bold rounded-lg hover:bg-yellow-400 transition text-center"
                                href="https://wa.me/628123456789?text=Tanya%20stok%20Frame%20Premium"
                            >
                                Tanya Stok
                            </a>
                        </div>
                    </div>
                    {/* Product Card 2 */}
                    <div className="group overflow-hidden rounded-xl border border-gray-200">
                        <div className="overflow-hidden bg-gray-100 aspect-video">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                alt="Lensa Anti Radiasi"
                                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                src="/produk2.png"
                            />
                        </div>
                        <div className="p-6 text-left">
                            <h4 className="font-bold text-lg mb-2">Lensa Anti Radiasi</h4>
                            <p className="text-sm text-gray-500 mb-6">
                                Melindungi mata dari 99% sinar biru yang berasal dari laptop
                                dan HP.
                            </p>
                            <a
                                className="inline-block w-full py-2 bg-brandYellow text-brandNavy font-bold rounded-lg hover:bg-yellow-400 transition text-center"
                                href="https://wa.me/628123456789?text=Tanya%20stok%20Lensa%20Anti%20Radiasi"
                            >
                                Tanya Stok
                            </a>
                        </div>
                    </div>
                    {/* Product Card 3 */}
                    <div className="group overflow-hidden rounded-xl border border-gray-200">
                        <div className="overflow-hidden bg-gray-100 aspect-video">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                alt="Kacamata Anak"
                                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                src="/produk3.png"
                            />
                        </div>
                        <div className="p-6 text-left">
                            <h4 className="font-bold text-lg mb-2">Kacamata Anak</h4>
                            <p className="text-sm text-gray-500 mb-6">
                                Desain ceria dengan bahan elastis yang tidak mudah patah saat
                                aktif bermain.
                            </p>
                            <a
                                className="inline-block w-full py-2 bg-brandYellow text-brandNavy font-bold rounded-lg hover:bg-yellow-400 transition text-center"
                                href="https://wa.me/628123456789?text=Tanya%20stok%20Kacamata%20Anak"
                            >
                                Tanya Stok
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
