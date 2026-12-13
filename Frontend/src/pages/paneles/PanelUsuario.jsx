import { Link } from 'react-router-dom'

// Conecta estos valores con tu API cuando tengas los datos reales
const ESTADISTICAS = [
    { valor: 0, texto: 'Cursos inscritos', barra: 'bg-primary' },
    { valor: 0, texto: 'Lecciones completadas', barra: 'bg-accent' },
    { valor: 0, texto: 'Días de racha', barra: 'bg-[#7C5CFF]' },
]

const ACCESOS = [
    {
        titulo: 'Explorar cursos',
        texto: 'Descubre nuevos cursos y aprende a tocar tus instrumentos favoritos.',
        accion: 'Ver cursos →',
        to: '/cursos',
        color: 'bg-[#DCE8FF]',
    },
    {
        titulo: 'Mis inscripciones',
        texto: 'Consulta los cursos en los que estás inscrito.',
        accion: 'Consultar →',
        to: '/inscripcion',
        color: 'bg-[#FFE8BB]',
    },
    {
        titulo: 'Mi aprendizaje',
        texto: 'Sigue tu progreso y desarrolla tus habilidades musicales.',
        accion: 'Próximamente',
        color: 'bg-[#E8DEFF]',
    },
]

function PanelUsuario() {

    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')
    const nombre = usuarioActivo?.nombre?.split(' ')[0] || 'estudiante'

    return (

        <main className="min-h-screen bg-soft px-6 py-12">

            <div className="max-w-7xl mx-auto">

                {/* SALUDO */}

                <header>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-ink">
                        ¡Hola, {nombre}!
                    </h1>
                    <p className="text-muted mt-2">
                        Bienvenido a tu espacio musical. ¡Continúa aprendiendo!
                    </p>
                </header>

                {/* CONTINUAR */}

                <section
                    aria-labelledby="continuar"
                    className="relative overflow-hidden mt-8 rounded-3xl bg-gradient-to-r from-night to-[#1B3A6B] text-white p-8 md:p-10"
                >
                    <div aria-hidden="true" className="absolute -bottom-20 -right-10 w-56 h-56 rounded-full bg-[#7C5CFF]/30" />

                    <div className="relative">
                        <p className="text-xs font-bold tracking-widest text-[#B8C7E6]">
                            CONTINÚA TU APRENDIZAJE
                        </p>
                        <h2 id="continuar" className="text-2xl md:text-3xl font-extrabold mt-2">
                            Aún no tienes cursos en progreso
                        </h2>
                        <p className="text-[#B8C7E6] mt-2 max-w-xl">
                            Elige tu primer curso y toca tu primera canción esta semana.
                        </p>
                        <Link
                            to="/cursos"
                            className="inline-block mt-6 bg-primary hover:bg-primary-dark text-white font-bold px-7 py-3 rounded-xl transition"
                        >
                            Explorar cursos →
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

export default PanelUsuario