import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <nav
                className="max-w-custom mx-auto px-4 py-4 flex items-center justify-between"
                data-purpose="main-navigation"
            >
                <Link href="/" className="text-2xl font-bold text-brandNavy" data-purpose="logo">
                    Optik <span className="text-brandYellow">JAYA</span>
                </Link>
                <div className="hidden md:flex space-x-6 text-sm font-medium">
                    <Link href="#layanan" className="hover:text-brandYellow transition">
                        Layanan
                    </Link>
                    <Link href="#produk" className="hover:text-brandYellow transition">
                        Produk
                    </Link>
                    <Link href="#promo" className="hover:text-brandYellow transition">
                        Promo
                    </Link>
                    <Link href="#testimoni" className="hover:text-brandYellow transition">
                        Testimoni
                    </Link>
                    <Link href="#lokasi" className="hover:text-brandYellow transition">
                        Lokasi
                    </Link>
                    <Link href="#kontak" className="hover:text-brandYellow transition">
                        Kontak
                    </Link>
                </div>
                <a
                    className="bg-brandNavy text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition flex items-center gap-2"
                    href="https://wa.me/628123456789"
                >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82c1.516.903 3.125 1.38 4.771 1.381 5.203 0 9.434-4.23 9.437-9.433.002-2.522-.982-4.893-2.77-6.681-1.788-1.789-4.159-2.774-6.685-2.775-5.207 0-9.438 4.232-9.44 9.435-.001 1.837.524 3.614 1.517 5.161l-.994 3.635 3.714-.974zm10.113-6.196c-.272-.136-1.609-.794-1.858-.884-.249-.091-.43-.136-.611.136-.181.272-.702.884-.86.1.068-.158.181-.317.317-.43.113-.113.25-.136.385-.226.273-.181.408-.34.544-.611.136-.272.068-.521-.045-.747-.113-.226-.611-1.472-.838-2.016-.221-.53-.446-.458-.611-.466l-.521-.008c-.181 0-.476.068-.724.34-.249.272-.951.93-.951 2.268 0 1.338.974 2.629 1.11 2.811.136.181 1.918 2.93 4.646 4.111.649.28 1.157.447 1.551.572.652.207 1.245.178 1.714.108.523-.078 1.609-.657 1.836-1.291.227-.635.227-1.179.159-1.291-.068-.113-.25-.181-.521-.317z"></path>
                    </svg>
                    Chat WA
                </a>
            </nav>
        </header>
    );
}
