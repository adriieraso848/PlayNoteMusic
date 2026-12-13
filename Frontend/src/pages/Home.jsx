import { Link } from 'react-router-dom'
import Logo from '../pages/Logo'

const BARRAS = [28, 38, 50, 34, 44, 58, 39, 30, 46, 55, 36, 48, 32, 42, 52, 35, 44, 29]
const TECLAS = Array.from({ length: 10 })
const NEGRAS = [0, 1, 3, 4, 5, 7, 8] // teclas negras después de estas posiciones

const STATS = [
  { valor: '+10.000', texto: 'Estudiantes activos' },
  { valor: '300+', texto: 'Lecciones' },
  { valor: '4,8 / 5', texto: 'Valoración promedio' },
  { valor: '15 min', texto: 'Al día bastan' },
]

const BENEFICIOS = [
  { color: 'bg-[#DCE8FF]', titulo: 'Lecciones guiadas', texto: 'Rutas paso a paso para principiantes: desde ubicar las teclas hasta tocar tu primera canción.' },
  { color: 'bg-[#FFE8BB]', titulo: 'Práctica con retroalimentación', texto: 'Te decimos en qué compás fallaste y cómo mejorarlo, para que cada minuto cuente.' },
  { color: 'bg-[#E8DEFF]', titulo: 'Clases en vivo', texto: 'Conéctate con profesores y otros estudiantes, resuelve dudas y gana retos juntos.', id: 'clases-en-vivo' },
]

const PASOS = [
  { titulo: 'Crea tu cuenta', texto: 'Es gratis y toma menos de un minuto.' },
  { titulo: 'Elige tu nivel', texto: 'Un breve test te lleva a la lección ideal.' },
  { titulo: 'Practica cada día', texto: 'Con 15 minutos diarios verás resultados.' },
]

function Home() {
  return (
    <div className="bg-white text-ink">
      <main>
        {/* PORTADA */}
        <section className="relative overflow-hidden bg-soft">
          <div aria-hidden="true" className="absolute -top-32 -right-20 w-96 h-96 rounded-full bg-[#DCE8FF]" />
          <div aria-hidden="true" className="absolute bottom-5 -left-20 w-48 h-48 rounded-full bg-[#EDE9FE]" />

          <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-[#FFF1D6] text-[#7A4A00] px-4 py-2 rounded-full text-xs font-bold mb-6">
                Explora el mundo de la música
              </span>

              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                Descubre, aprende y <span className="text-primary">disfruta</span> de la música.
              </h1>

              <div aria-hidden="true" className="w-12 h-1 bg-accent rounded-full mt-6" />

              <p className="text-muted text-base md:text-lg mt-5 max-w-md leading-relaxed">
                Lecciones cortas, práctica con retroalimentación y clases en vivo. Toca tu primera canción esta semana.
              </p>

              <div className="flex flex-wrap gap-3 mt-7">
                <Link to="/registro" className="bg-primary hover:bg-primary-dark text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-200 transition">
                  Empezar gratis →
                </Link>
                <Link to="/cursos" className="bg-white border border-[#CBD5E1] hover:bg-soft text-ink font-semibold px-6 py-3.5 rounded-xl transition">
                  Ver una clase
                </Link>
              </div>
            </div>

            {/* PIANO */}
            <div className="relative flex justify-center items-center py-8" aria-hidden="true">
              <div className="hidden sm:block absolute top-0 left-0 bg-white rounded-2xl px-4 py-3 shadow-xl z-20 text-xs font-bold">
                <span className="text-accent mr-2">●</span>Racha de 7 días
              </div>

              <div className="w-full max-w-md bg-gradient-to-br from-[#1B3A6B] to-night rounded-[30px] p-4 pt-7 shadow-2xl">
                <div className="flex items-end gap-1 h-12 mb-4 overflow-hidden">
                  {BARRAS.map((altura, i) => (
                    <div
                      key={i}
                      className={`eq-bar flex-1 rounded-t-sm ${i > 13 ? 'bg-[#2C4A85]' : 'bg-sky'}`}
                      style={{ height: `${altura}px`, animationDelay: `${i * 70}ms` }}
                    />
                  ))}
                </div>

                <div className="relative flex h-28 md:h-32 gap-[2px] rounded-b-xl">
                  {TECLAS.map((_, i) => (
                    <div key={i} className={`flex-1 rounded-b-md ${i === 4 ? 'bg-accent' : 'bg-white'}`} />
                  ))}
                  <div className="absolute inset-0 grid grid-cols-10 pointer-events-none">
                    {TECLAS.map((_, i) => (
                      <div key={i} className="relative">
                        {NEGRAS.includes(i) && (
                          <div className="absolute top-0 -right-[18%] w-[36%] h-[62%] z-10 bg-night rounded-b-md shadow-md" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="hidden sm:block absolute bottom-0 right-0 bg-white rounded-2xl px-4 py-3 shadow-xl text-xs font-bold">
                <span className="text-green-700 mr-2">●</span>Lección completada
              </div>
            </div>
          </div>
        </section>

        {/* ESTADÍSTICAS */}
        <section className="bg-soft border-y border-line">
          <dl className="max-w-7xl mx-auto px-6 py-7 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.texto}>
                <dt className="sr-only">{s.texto}</dt>
                <dd className="text-3xl font-extrabold text-primary-dark">{s.valor}</dd>
                <dd className="text-sm text-muted mt-1" aria-hidden="true">{s.texto}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* BENEFICIOS */}
        <section id="lecciones" className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold">Todo para aprender sin complicarte</h2>
              <p className="text-muted mt-4">Una sola app, de la primera nota a tu primera canción.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {BENEFICIOS.map((b) => (
                <article key={b.titulo} id={b.id} className="border border-line rounded-2xl p-6 shadow-[0_8px_25px_rgba(30,64,120,0.05)]">
                  <div aria-hidden="true" className={`w-10 h-10 rounded-xl ${b.color}`} />
                  <h3 className="font-bold text-lg mt-4">{b.titulo}</h3>
                  <p className="text-muted text-sm mt-2 leading-relaxed">{b.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CÓMO EMPEZAR */}
        <section id="como-funciona" className="py-12 pb-24">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-extrabold text-center mb-14">Así de fácil es empezar</h2>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {PASOS.map((p, i) => (
                <li key={p.titulo}>
                  <div aria-hidden="true" className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto">
                    {i + 1}
                  </div>
                  <h3 className="font-bold mt-4">{p.titulo}</h3>
                  <p className="text-sm text-muted mt-2 max-w-xs mx-auto">{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* INVITACIÓN */}
        <section id="empezar" className="max-w-7xl mx-auto px-6 pb-16">
          <div className="relative overflow-hidden bg-gradient-to-r from-night to-[#1B3A6B] rounded-3xl px-8 py-14 md:py-16 text-center text-white">
            <div aria-hidden="true" className="absolute -bottom-24 -right-5 w-56 h-56 rounded-full bg-[#7C5CFF]/30" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-extrabold">
                Tu primera canción, <span className="text-accent">en una semana.</span>
              </h2>
              <p className="text-[#B8C7E6] mt-4">Crea tu cuenta gratis y empieza hoy.</p>
              <Link to="/registro" className="inline-block bg-primary hover:bg-primary-dark text-white font-bold px-7 py-3 rounded-xl mt-7 transition">
                Crear cuenta gratis →
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* PIE DE PÁGINA */}
      <footer className="border-t border-line bg-white">
        <div className="max-w-7xl mx-auto px-6 py-7 flex flex-col md:flex-row justify-between items-center gap-4">
          <Link to="/" aria-label="PlayNoteMusic, inicio">
            <Logo size={30} />
          </Link>
          <p className="text-sm text-muted text-center">© 2026 PlayNoteMusic · Términos · Privacidad · Contacto</p>
        </div>
      </footer>
    </div>
  )
}

export default Home