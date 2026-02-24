export default function HeroSection() {
    return (
        <section className="relative bg-white pt-16 pb-24 overflow-hidden" id="hero">
            <div className="max-w-custom mx-auto px-4 grid md:grid-cols-2 items-center gap-12">
                <div data-purpose="hero-content">
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                        Kacamata Nyaman, <br />
                        <span className="text-brandYellow">Penglihatan Lebih Jelas</span>
                    </h1>
                    <p className="text-gray-600 text-lg mb-8">
                        Lengkapi gaya Anda dengan koleksi frame modern dan lensa berkualitas
                        tinggi. Kami hadir untuk memberikan solusi penglihatan terbaik bagi
                        keluarga Anda.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            className="bg-brandNavy text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition"
                            href="https://wa.me/628123456789?text=Halo%20Optik%20Jaya,%20saya%20ingin%20konsultasi%20mata"
                        >
                            Chat untuk Konsultasi
                        </a>
                        <a
                            className="border-2 border-brandNavy text-brandNavy px-8 py-3 rounded-lg font-semibold hover:bg-brandNavy hover:text-white transition"
                            href="#promo"
                        >
                            Lihat Promo
                        </a>
                    </div>
                    {/* Mini Cards */}
                    <div className="grid grid-cols-3 gap-3 mt-12">
                        <div className="bg-gray-50 p-3 rounded-lg border-l-4 border-brandYellow">
                            <p className="text-xs font-bold text-brandNavy">Cek Mata</p>
                            <p className="text-[10px] text-gray-500">Gratis &amp; Akurat</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg border-l-4 border-brandYellow">
                            <p className="text-xs font-bold text-brandNavy">Frame &amp; Lensa</p>
                            <p className="text-[10px] text-gray-500">Koleksi Terlengkap</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg border-l-4 border-brandYellow">
                            <p className="text-xs font-bold text-brandNavy">Garansi</p>
                            <p className="text-[10px] text-gray-500">Kepuasan 100%</p>
                        </div>
                    </div>
                </div>
                <div className="relative" data-purpose="hero-image">
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-brandYellow/10 rounded-full blur-3xl -z-10"></div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        alt="Tampilan Toko Optik"
                        className="rounded-2xl shadow-2xl w-full object-cover"
                        src="/hero-section.png"
                    />
                </div>
            </div>
        </section>
    );
}
