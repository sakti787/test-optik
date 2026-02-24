import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-brandNavy text-white py-16">
            <div className="max-w-custom mx-auto px-4 grid md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="text-2xl font-bold mb-6">
                        Optik <span className="text-brandYellow">JAYA</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Solusi penglihatan terbaik dengan sentuhan profesional dan koleksi
                        terlengkap di kota Anda.
                    </p>
                </div>
                <div>
                    <h4 className="font-bold mb-6">Navigasi</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>
                            <Link href="#layanan" className="hover:text-brandYellow transition">
                                Layanan Kami
                            </Link>
                        </li>
                        <li>
                            <Link href="#produk" className="hover:text-brandYellow transition">
                                Produk Pilihan
                            </Link>
                        </li>
                        <li>
                            <Link href="#promo" className="hover:text-brandYellow transition">
                                Promo Spesial
                            </Link>
                        </li>
                        <li>
                            <Link href="#lokasi" className="hover:text-brandYellow transition">
                                Lokasi Toko
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-6">Kontak Kami</h4>
                    <ul className="space-y-3 text-sm text-gray-400">
                        <li>Telp: (021) 1234-5678</li>
                        <li>WA: 0812-3456-7890</li>
                        <li>Email: info@optikjaya.com</li>
                        <li>IG: @optikjaya.id</li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-6">Pembayaran</h4>
                    <div className="flex flex-wrap gap-2 opacity-50">
                        <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">
                            BCA
                        </div>
                        <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">
                            MANDIRI
                        </div>
                        <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">
                            QRIS
                        </div>
                        <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold">
                            CASH
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-custom mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
                © 2023 Optik Jaya. Seluruh Hak Cipta Dilindungi.
            </div>
        </footer>
    );
}
