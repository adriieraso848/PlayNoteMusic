import { Link } from 'react-router-dom'

// Conecta estos valores con tu API cuando tengas los datos reales
const ESTADISTICAS = [
    { valor: 0, texto: 'Cursos activos', barra: 'bg-primary' },
    { valor: 0, texto: 'Estudiantes', barra: 'bg-accent' },
    { valor: 0, texto: 'Tareas por revisar', barra: 'bg-[#7C5CFF]' },
]

const ACCESOS = [
    {
        titulo: 'Mis cursos',
        texto: 'Consulta y administra tus cursos de música.',
        accion: 'Ver cursos →',
        to: '/cursos',
        color: 'bg-[#DCE8FF]',
    },
    {
        titulo: 'Estudiantes',
        texto: 'Consulta quiénes están inscritos en tus cursos y cómo avanzan.',
        accion: 'Próximamente',
        color: 'bg-[#FFE8BB]',
    },
    {
        titulo: 'Mi perfil',
        texto: 'Consulta y actualiza tu información como profesor.',
        accion: 'Próximamente',
        color: 'bg-[#E8DEFF]',
    },
]

function PanelProfesor() {

    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')
    const nombre = usuarioActivo?.nombre?.split(' ')[0] || 'profesor'

    return (

        <main className="min-h-screen bg-soft px-6 py-12">

            <div className="max-w-7xl mx-auto">

                {/* SALUDO */}

                <header>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-ink">
                        ¡Hola, {nombre}!
                    </h1>
                    <p className="text-muted mt-2">
                        Bienvenido a tu espacio de enseñanza musical.
                    </p>
                </header>

                {/* ACCION PRINCIPAL */}

                <section
                    aria-labelledby="gestion"
                    className="relative overflow-hidden mt-8 rounded-3xl bg-gradient-to-r from-night to-[#1B3A6B] text-white p-8 md:p-10"
                >
                    <div aria-hidden="true" className="absolute -bottom-20 -right-10 w-56 h-56 rounded-full bg-[#7C5CFF]/30" />

                    <div className="relative">
                        <p className="text-xs font-bold tracking-widest text-[#B8C7E6]">
                            PANEL DEL PROFESOR
                        </p>
                        <h2 id="gestion" className="text-2xl md:text-3xl font-extrabold mt-2">
                            Gestiona tus cursos y a tus estudiantes
                        </h2>
                        <p className="text-[#B8C7E6] mt-2 max-w-xl">
                            Revisa tus cursos, acompaña el avance de cada estudiante y mantén tus clases al día.
                        </p>
                        <Link
                            to="/cursos"
                            className="inline-block mt-6 bg-primary hover:bg-primary-dark text-white font-bold px-7 py-3 rounded-xl transition"
                        >
                            Ver mis cursos →
                        </Link>
                    </div>
                </section>

                {/* ESTADISTICAS */}

                <dl className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
                    {ESTADISTICAS.map((e) => (
                        <div key={e.texto} className="bg-white border border-line rounded-2xl p-6 shadow-[0_8px_25px_rgba(30,64,120,0.05)]">
                            <div aria-hidden="true" className={`w-10 h-1.5 rounded-full ${e.barra}`} />
                            <dd className="text-3xl font-extrabold text-ink mt-4">{e.valor}</dd>
                            <dt className="text-sm text-muted mt-1">{e.texto}</dt>
                        </div>
                    ))}
                </dl>

                {/* ACCESOS */}

                <section aria-labelledby="accesos" className="mt-10">

                    <h2 id="accesos" className="text-xl font-bold text-ink">
                        ¿Qué quieres hacer hoy?
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">

                        {ACCESOS.map((a) => {

                            const contenido = (
                                <>
                                    <div aria-hidden="true" className={`w-10 h-10 rounded-xl ${a.color}`} />
                                    <h3 className="text-lg font-bold text-ink mt-4">{a.titulo}</h3>
                                    <p className="text-muted text-sm mt-2 leading-relaxed">{a.texto}</p>
                                    <span className={`inline-block mt-5 text-sm font-semibold ${a.to ? 'text-primary-dark' : 'text-muted'}`}>
                                        {a.accion}
                                    </span>
                                </>
                            )

                            const base = 'block bg-white border border-line rounded-2xl p-7 shadow-[0_8px_25px_rgba(30,64,120,0.05)]'

                            return a.to ? (
                                <Link
                                    key={a.titulo}
                                    to={a.to}
                                    className={`${base} hover:-translate-y-1 hover:border-primary transition focus-visible:outline-2 focus-visible:outline-primary motion-reduce:transition-none`}
                                >
                                    {contenido}
                                </Link>
                            ) : (
                                <div key={a.titulo} className={`${base} opacity-80`}>
                                    {contenido}
                                </div>
                            )
                        })}

                    </div>

                </section>

            </div>

        </main>

    )

}

export default PanelProfesor