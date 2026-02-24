export default function Testimonials() {
    return (
        <section className="py-20 bg-slate-50" id="testimoni">
            <div className="max-w-custom mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-16">Apa Kata Mereka?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Testi 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm italic">
                        <p className="text-brandYellow mb-4 text-xl">★★★★★</p>
                        <p className="text-gray-600 mb-6">
                            &quot;Pemeriksaan matanya detail banget. Penjelasan optisinya mudah
                            dimengerti. Frame-nya keren-keren!&quot;
                        </p>
                        <p className="font-bold text-brandNavy">— Andi Saputra</p>
                    </div>
                    {/* Testi 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm italic">
                        <p className="text-brandYellow mb-4 text-xl">★★★★★</p>
                        <p className="text-gray-600 mb-6">
                            &quot;Lensa anti radiasi-nya bikin mata nggak gampang lelah pas kerja
                            depan laptop. Mantap Optik Jaya!&quot;
                        </p>
                        <p className="font-bold text-brandNavy">— Siti Rahma</p>
                    </div>
                    {/* Testi 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-sm italic">
                        <p className="text-brandYellow mb-4 text-xl">★★★★★</p>
                        <p className="text-gray-600 mb-6">
                            &quot;Servisnya super ramah, harga kacamata anaknya juga terjangkau
                            tapi tetap awet dipakai si kecil.&quot;
                        </p>
                        <p className="font-bold text-brandNavy">— Ibu Lutfi</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
