
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'


// LECCIONES DEL CURSO
const LECCIONES = [

    {
        titulo: 'Primera lección: Partes de la guitarra',
        imagen: '/img/Partes-de-una-guitarra-.webp',
        etiqueta: 'Partes de la Guitarra'
    },

    {
        titulo: 'Segunda lección: Afinación',
        imagen: '/img/afinacion.jpg',
        etiqueta: 'Afinación de la Guitarra'
    },

    {
        titulo: 'Tercera lección: Postura',
        imagen: '/img/postura.jpg',
        etiqueta: 'Postura Correcta'
    },

    {
        titulo: 'Cuarta lección: Acordes básicos',
        imagen: '/img/acordes.jpg',
        etiqueta: 'Acordes Básicos'
    },

    {
        titulo: 'Quinta lección: Práctica',
        imagen: '/img/guitarra1.jpg',
        etiqueta: '¡Practica Cambios de Acordes!'
    },

    {
        titulo: 'Sexta lección: Consejos de aprendizaje',
        imagen: '/img/aprender.jpg',
        etiqueta: 'Consejos para Tocar Guitarra'
    }

]


function DetalleCurso() {

    const navigate = useNavigate()

    // OBTENER CURSO
    let datosGuardados = localStorage.getItem('cursoSeleccionado')

    let curso = datosGuardados ? JSON.parse(datosGuardados) : null


    // INICIAR LECCION
    function iniciarLeccion(leccion) {

        Swal.fire({
            icon: 'info',
            title: 'Comenzando lección',
            text: leccion.titulo,
            confirmButtonText: 'Entendido'
        })

    }


    // IR A INSCRIPCION
    function irAInscripcion() {

        let usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo'))

        if (usuarioActivo == null) {

            Swal.fire({
                icon: 'warning',
                title: 'Inicia sesión',
                text: 'Debes iniciar sesión para inscribirte en un curso.',
                confirmButtonText: 'Iniciar sesión'
            }).then(() => {

                navigate('/login')

            })

            return
        }

        navigate('/inscripcion')

    }


    // COMPROBAR CURSO
    if (curso == null) {

        return (

            <section className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-6">

                <div className="bg-white border border-[#DCEEFF] rounded-2xl p-8 text-center max-w-md">

                    <h2 className="text-2xl font-bold text-[#16324F]">
                        No hay un curso seleccionado
                    </h2>

                    <p className="text-[#64748B] mt-3">
                        Regresa al catálogo y selecciona un curso para consultar sus detalles.
                    </p>

                    <Link
                        to="/cursos"
                        className="inline-block mt-6 bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold px-7 py-3 rounded-full transition"
                    >
                        Ir al catálogo
                    </Link>

                </div>

            </section>

        )

    }


    return (

        <div className="min-h-screen bg-[#F5F7FA] px-5 py-10 md:px-10">

            <main className="max-w-7xl mx-auto bg-white rounded-3xl border border-[#DCEEFF] shadow-sm overflow-hidden">


                {/* ENCABEZADO */}
                <header className="bg-[#DCEEFF] px-6 sm:px-10 py-7">

                    <h1 className="text-center text-[#16324F] font-bold text-xl md:text-2xl">
                        {curso.nombre}
                    </h1>

                </header>


                {/* CONTENIDO */}
                <section className="px-6 sm:px-10 py-10">

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-7">


                        {/* INFORMACION DEL CURSO */}
                        <div className="md:col-span-1 flex flex-col gap-6">


                            <div className="bg-[#DCEEFF] rounded-2xl p-3 border border-[#DCEEFF]">

                                <div className="rounded-xl overflow-hidden bg-white" style={{ aspectRatio: "4 / 3" }} >

                                    <img
                                        src={curso.imagen}
                                        alt={curso.nombre}
                                        className="w-full h-full object-cover"
                                    />

                                </div>

                                <p className="text-[#16324F] text-sm font-semibold mt-4">
                                    Instructor: {curso.instructor}
                                </p>

                            </div>


                            <div className="bg-[#F5F7FA] rounded-2xl p-5 border border-[#DCEEFF]">

                                <h2 className="text-[#16324F] font-bold text-lg mb-4">
                                    {curso.nombre}
                                </h2>

                                <ul className="text-[#64748B] text-sm space-y-3 mb-4">

                                    <li>
                                        Duración: {curso.horas} horas
                                    </li>

                                    <li>
                                        Lecciones: {curso.lecciones}
                                    </li>

                                </ul>

                                <p className="text-[#2F80ED] text-sm font-semibold">
                                    Nivel: {curso.nivel}
                                </p>

                            </div>

                        </div>


                        {/* LECCIONES */}
                        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                            {LECCIONES.map((leccion, indice) => (

                                <article
                                    key={indice}
                                    className="bg-[#F5F7FA] border border-[#DCEEFF] rounded-2xl p-3 flex flex-col"
                                >

                                    <div className="rounded-xl overflow-hidden bg-[#DCEEFF]" style={{ aspectRatio: "16 / 10" }}>

                                        <img
                                            src={leccion.imagen}
                                            alt={leccion.etiqueta}
                                            className="w-full h-full object-cover"
                                        />

                                    </div>

                                    <span className="text-[#2F80ED] text-xs font-bold mt-4">
                                        {leccion.etiqueta}
                                    </span>

                                    <p className="text-[#64748B] text-xs mt-2">
                                        36 minutos
                                    </p>

                                    <h3 className="text-[#16324F] text-sm font-semibold mt-2 mb-4">
                                        {leccion.titulo}
                                    </h3>

                                    <button
                                        onClick={() => iniciarLeccion(leccion)}
                                        className="mt-auto bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold text-sm rounded-full py-3 transition"
                                    >
                                        Iniciar lección ▶
                                    </button>

                                </article>

                            ))}

                        </div>

                    </div>


                    {/* BOTON INSCRIBIRME */}
                    <div className="flex justify-end mt-10">

                        <button
                            onClick={irAInscripcion}
                            className="bg-[#2F80ED] hover:bg-[#16324F] text-white font-bold text-sm px-8 py-4 rounded-full transition"
                        >
                            Inscribirme
                        </button>

                    </div>

                </section>

            </main>


            {/* PIE DE PAGINA */}
            <footer className="text-center text-[#64748B] text-sm py-8">
                © 2026 PLAYNOTEMUSIC - HECHO PARA QUIENES AMAN LA MÚSICA
            </footer>

        </div>

    )

}

export default DetalleCurso
