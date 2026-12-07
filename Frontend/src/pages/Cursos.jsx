
import { useNavigate } from 'react-router-dom'

function Cursos() {

    const navigate = useNavigate()


    // INFORMACION DE LOS CURSOS
    const cursos = [

        {
            nombre: 'Guitarra Básica',
            instructor: 'Alejandro Sans',
            horas: 18,
            lecciones: 40,
            nivel: 'Principiante',
            imagen: '/img/guitarra1.jpg',
            descripcion: 'Domina los acordes básicos, el ritmo, el rasgueo y las técnicas esenciales para interpretar tus canciones favoritas.'
        }

    ]


    // SELECCIONAR CURSO
    function seleccionarCurso(curso) {

        localStorage.setItem(
            'cursoSeleccionado',
            JSON.stringify(curso)
        )

        navigate('/detalle-curso')

    }


    return (

        <div className="min-h-screen bg-[#F5F7FA] text-[#16324F]">


            {/* PRESENTACION */}
            <section className="bg-[#DCEEFF] px-6 py-20 md:py-28">

                <div className="max-w-7xl mx-auto">

                    <p className="text-[#2F80ED] font-bold text-sm tracking-widest mb-5">
                        APRENDE A TU RITMO
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-2xl">
                        Desbloquea tu potencial musical
                    </h1>

                    <p className="text-[#64748B] text-lg mt-6 max-w-xl">
                        Encuentra cursos de diferentes instrumentos musicales y desarrolla tus habilidades aprendiendo a tu propio ritmo.
                    </p>

                    <a
                        href="#catalogo"
                        className="inline-block mt-8 bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold px-8 py-3.5 rounded-full transition"
                    >
                        Explorar catálogo
                    </a>

                </div>

            </section>


            {/* CATALOGO */}
            <section id="catalogo" className="max-w-7xl mx-auto px-6 py-20">

                <div className="mb-10">

                    <p className="text-[#2F80ED] font-bold text-sm tracking-widest mb-2">
                        CATÁLOGO
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-[#16324F]">
                        Descubre tu curso ideal
                    </h2>

                    <p className="text-[#64748B] mt-3">
                        Explora los cursos disponibles y encuentra el instrumento que deseas aprender.
                    </p>

                </div>


                {/* TARJETAS */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">

                    {cursos.map((curso, indice) => (

                        <article
                            key={indice}
                            className="bg-white rounded-2xl border border-[#DCEEFF] p-5 shadow-sm hover:shadow-md transition"
                        >

                            <div className="h-48 rounded-xl overflow-hidden bg-[#DCEEFF]">

                                <img
                                    src={curso.imagen}
                                    alt={curso.nombre}
                                    className="w-full h-full object-cover"
                                />

                            </div>

                            <p className="text-sm font-bold text-[#2F80ED] mt-5">
                                {curso.nivel}
                            </p>

                            <h3 className="text-xl font-bold text-[#16324F] mt-2">
                                {curso.nombre}
                            </h3>

                            <p className="text-[#64748B] text-sm mt-3">
                                {curso.descripcion}
                            </p>

                            <button
                                onClick={() => seleccionarCurso(curso)}
                                className="w-full mt-5 bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold py-3 rounded-xl transition"
                            >
                                Ver curso
                            </button>

                        </article>

                    ))}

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

export default Cursos
