
import { Link } from 'react-router-dom'

function Inicio() {

    return (
        <div className="min-h-screen bg-[#F5F7FA] text-[#16324F]">

            {/* PRESENTACION */}
            <section id="inicio" className="bg-[#DCEEFF]">

                <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

                    <div>

                        <p className="text-[#2F80ED] font-bold text-sm tracking-widest mb-5">
                            APRENDE A TU RITMO
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-[#16324F]">
                            Desbloquea tu potencial musical
                        </h1>

                        <p className="text-[#64748B] text-lg mt-6 max-w-lg">
                            Aprende a tocar instrumentos musicales en cualquier lugar y en cualquier momento.
                        </p>

                        <Link
                            to="/#cursos"
                            className="inline-block mt-8 bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold px-8 py-3.5 rounded-full transition"
                        >
                            Explorar cursos
                        </Link>

                    </div>

                    <div className="flex justify-center">

                        <div className="w-full max-w-md bg-white rounded-3xl p-10 shadow-sm text-center border border-[#DCEEFF]">

                            <div className="text-8xl text-[#2F80ED]">
                                ♪
                            </div>

                            <div className="flex justify-center gap-3 mt-5">
                                <div className="w-3 h-3 rounded-full bg-[#2F80ED]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#8B7CF6]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#F5C451]"></div>
                                <div className="w-3 h-3 rounded-full bg-[#16A34A]"></div>
                            </div>

                            <p className="text-[#16324F] font-semibold mt-6 text-lg">
                                Tu aprendizaje musical comienza aquí
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* CURSOS */}
            <section id="cursos">

                <div className="max-w-7xl mx-auto px-6 py-20">

                    <div className="mb-10">

                        <p className="text-[#2F80ED] font-bold text-sm tracking-widest mb-2">
                            CATÁLOGO
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-[#16324F]">
                            Descubre tu curso ideal
                        </h2>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

                        {/* GUITARRA */}
                        <article className="bg-white rounded-2xl border border-[#DCEEFF] p-5 shadow-sm hover:shadow-md transition">

                            <div className="h-44 rounded-xl bg-[#DCEEFF] flex items-center justify-center">
                                <span className="text-7xl text-[#2F80ED]">♪</span>
                            </div>

                            <p className="text-sm font-bold text-[#2F80ED] mt-5">
                                PRINCIPIANTE
                            </p>

                            <h3 className="text-xl font-bold text-[#16324F] mt-2">
                                Fundamentos de la guitarra
                            </h3>

                        </article>

                        {/* PIANO */}
                        <article className="bg-white rounded-2xl border border-[#DCEEFF] p-5 shadow-sm hover:shadow-md transition">

                            <div className="h-44 rounded-xl bg-[#DCEEFF] flex items-center justify-center">
                                <span className="text-7xl text-[#2F80ED]">♫</span>
                            </div>

                            <p className="text-sm font-bold text-[#2F80ED] mt-5">
                                INTERMEDIO
                            </p>

                            <h3 className="text-xl font-bold text-[#16324F] mt-2">
                                Dominio del piano
                            </h3>

                        </article>

                        {/* VIOLIN */}
                        <article className="bg-white rounded-2xl border border-[#DCEEFF] p-5 shadow-sm hover:shadow-md transition">

                            <div className="h-44 rounded-xl bg-[#DCEEFF] flex items-center justify-center">
                                <span className="text-7xl text-[#2F80ED]">♬</span>
                            </div>

                            <p className="text-sm font-bold text-[#2F80ED] mt-5">
                                AVANZADO
                            </p>

                            <h3 className="text-xl font-bold text-[#16324F] mt-2">
                                Concierto de violín
                            </h3>

                        </article>

                    </div>

                </div>

            </section>

            {/* BENEFICIOS */}
            <section id="beneficios" className="bg-white border-t border-[#DCEEFF]">

                <div className="max-w-7xl mx-auto px-6 py-16">

                    <h2 className="text-2xl md:text-3xl font-bold text-center text-[#16324F] mb-12">
                        Aprende con PlayNoteMusic
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                        <div className="flex items-center gap-3">
                            <span className="w-12 h-12 rounded-full bg-[#DCEEFF] flex items-center justify-center text-[#2F80ED] text-xl">
                                ▶
                            </span>
                            <p className="font-semibold text-[#16324F] text-sm">
                                Lecciones en video HD
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="w-12 h-12 rounded-full bg-[#DCEEFF] flex items-center justify-center text-[#2F80ED] text-xl">
                                ▤
                            </span>
                            <p className="font-semibold text-[#16324F] text-sm">
                                Material descargable
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="w-12 h-12 rounded-full bg-[#DCEEFF] flex items-center justify-center text-[#2F80ED] text-xl">
                                ★
                            </span>
                            <p className="font-semibold text-[#16324F] text-sm">
                                Certificados
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="w-12 h-12 rounded-full bg-[#DCEEFF] flex items-center justify-center text-[#2F80ED] text-xl">
                                ✓
                            </span>
                            <p className="font-semibold text-[#16324F] text-sm">
                                Evaluaciones
                            </p>
                        </div>

                    </div>

                </div>

            </section>

            {/* PIE DE PAGINA */}
            <footer className="bg-[#16324F] text-white text-center py-7 px-4">

                <p className="text-sm">
                    © 2026 PLAYNOTEMUSIC - HECHO PARA QUIENES AMAN LA MÚSICA
                </p>

            </footer>

        </div>
    )

}

export default Inicio
