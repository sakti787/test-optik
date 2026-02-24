"use client";

import { useState } from "react";
import Image from "next/image";

export default function BookingForm() {
    const [formData, setFormData] = useState({
        name: "",
        whatsapp: "",
        service: "Cek Mata Gratis",
        date: "",
        note: "",
    });

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const message = `Halo Optik Jaya, saya ingin booking layanan:
Nama: ${formData.name}
WhatsApp: ${formData.whatsapp}
Layanan: ${formData.service}
Tanggal: ${formData.date}
Catatan: ${formData.note || "-"}`;

        const encodedMessage = encodeURIComponent(message);
        const waUrl = `https://wa.me/628123456789?text=${encodedMessage}`;

        window.open(waUrl, "_blank");
    };

    return (
        <section className="py-24 bg-gradient-to-br from-slate-50 to-slate-200 relative overflow-hidden" id="kontak">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brandYellow/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-full max-w-lg h-96 bg-brandNavy/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-custom mx-auto px-4 relative z-10">
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-white/50 overflow-hidden">
                    <div className="grid lg:grid-cols-5 h-full">

                        {/* Left Column - Image & Info */}
                        <div className="lg:col-span-2 relative bg-brandNavy text-white p-10 flex flex-col justify-between overflow-hidden">
                            <div className="absolute inset-0 z-0">
                                {/* Use one of the provided static placeholder structures */}
                                <img
                                    src="/booking.png"
                                    alt="Konsultasi Optik Profesional"
                                    className="object-cover w-full h-full opacity-20"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-brandNavy via-brandNavy/80 to-transparent"></div>
                            </div>

                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold mb-4 leading-tight">Mulai Perjalanan<br />Penglihatan Sempurna Anda</h2>
                                <p className="text-slate-300 font-light mb-8">
                                    Dapatkan konsultasi personal dengan ahli optometri berpengalaman kami di lingkungan yang nyaman dan profesional.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/10 p-3 rounded-full shrink-0">
                                            <svg className="w-5 h-5 text-brandYellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold">Konsultasi Gratis</h4>
                                            <p className="text-sm text-slate-400">Pemeriksaan mata lengkap tanpa biaya awal.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/10 p-3 rounded-full shrink-0">
                                            <svg className="w-5 h-5 text-brandYellow" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold">Tanpa Antre</h4>
                                            <p className="text-sm text-slate-400">Prioritas layanan untuk pelanggan yang telah booking.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="relative z-10 mt-12 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                                <div className="flex gap-4 items-center">
                                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 shadow-lg">
                                        <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.224-3.82c1.516.903 3.125 1.38 4.771 1.381 5.203 0 9.434-4.23 9.437-9.433.002-2.522-.982-4.893-2.77-6.681-1.788-1.789-4.159-2.774-6.685-2.775-5.207 0-9.438 4.232-9.44 9.435-.001 1.837.524 3.614 1.517 5.161l-.994 3.635 3.714-.974zm10.113-6.196c-.272-.136-1.609-.794-1.858-.884-.249-.091-.43-.136-.611.136-.181.272-.702.884-.86.1.068-.158.181-.317.317-.43.113-.113.25-.136.385-.226.273-.181.408-.34.544-.611.136-.272.068-.521-.045-.747-.113-.226-.611-1.472-.838-2.016-.221-.53-.446-.458-.611-.466l-.521-.008c-.181 0-.476.068-.724.34-.249.272-.951.93-.951 2.268 0 1.338.974 2.629 1.11 2.811.136.181 1.918 2.93 4.646 4.111.649.28 1.157.447 1.551.572.652.207 1.245.178 1.714.108.523-.078 1.609-.657 1.836-1.291.227-.635.227-1.179.159-1.291-.068-.113-.25-.181-.521-.317z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h5 className="font-semibold">Booking Langsung?</h5>
                                        <p className="text-xs text-slate-300">Hubungi kami via WhatsApp</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Form */}
                        <div className="lg:col-span-3 p-10 lg:p-14">
                            <div className="mb-8 relative">
                                <h3 className="text-2xl font-bold text-brandNavy mb-2">Buat Janji Temu</h3>
                                <p className="text-gray-500">Lengkapi detail di bawah untuk menjadwalkan kunjungan Anda.</p>
                                <div className="absolute -bottom-4 left-0 w-12 h-1 bg-brandYellow rounded-full"></div>
                            </div>

                            <form className="space-y-6" data-purpose="booking-form" onSubmit={handleSubmit}>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700" htmlFor="name">
                                            Nama Lengkap <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            className="w-full bg-slate-50 border-0 ring-1 ring-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brandYellow focus:bg-white transition-all shadow-sm"
                                            id="name"
                                            name="name"
                                            placeholder="Masukkan nama Anda"
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700" htmlFor="whatsapp">
                                            Nomor WhatsApp <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            className="w-full bg-slate-50 border-0 ring-1 ring-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brandYellow focus:bg-white transition-all shadow-sm"
                                            id="whatsapp"
                                            name="whatsapp"
                                            placeholder="Cth: 08123456789"
                                            required
                                            type="tel"
                                            value={formData.whatsapp}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700" htmlFor="service">
                                            Pilih Layanan <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <select
                                                className="w-full bg-slate-50 border-0 ring-1 ring-gray-200 rounded-xl px-4 py-3 appearance-none focus:ring-2 focus:ring-brandYellow focus:bg-white transition-all shadow-sm cursor-pointer"
                                                id="service"
                                                name="service"
                                                value={formData.service}
                                                onChange={handleChange}
                                            >
                                                <option value="Cek Mata Gratis">Cek Mata Gratis</option>
                                                <option value="Konsultasi Frame">Konsultasi Frame Baru</option>
                                                <option value="Ganti Lensa">Ganti Lensa Saja</option>
                                                <option value="Servis Kacamata">Servis / Perbaikan</option>
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-gray-700" htmlFor="date">
                                            Tanggal Kunjungan <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            className="w-full bg-slate-50 border-0 ring-1 ring-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brandYellow focus:bg-white transition-all shadow-sm"
                                            id="date"
                                            name="date"
                                            required
                                            type="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-gray-700" htmlFor="note">
                                        Catatan Tambahan
                                    </label>
                                    <textarea
                                        className="w-full bg-slate-50 border-0 ring-1 ring-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brandYellow focus:bg-white transition-all shadow-sm resize-none"
                                        id="note"
                                        name="note"
                                        placeholder="Contoh: Mata sering pegal saat bekerja di depan komputer, butuh lensa anti radiasi."
                                        rows={3}
                                        value={formData.note}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <button
                                    className="w-full bg-brandNavy text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 group"
                                    type="submit"
                                >
                                    <span>Kirim via WhatsApp</span>
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                                <p className="text-xs text-center text-gray-400 mt-4">
                                    Dengan mengklik tombol di atas, Anda akan diarahkan ke WhatsApp untuk konfirmasi jadwal.
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
