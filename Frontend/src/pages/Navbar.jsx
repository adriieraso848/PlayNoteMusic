
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Logo from './Logo'

const ENLACES = [
    { to: '/#lecciones', texto: 'Lecciones' },
    { to: '/#como-funciona', texto: 'Cómo funciona' },
    { to: '/#clases-en-vivo', texto: 'Clases en vivo' },
]

// A QUE PANEL VA CADA ROL
function rutaPanel(idRol) {
    if (Number(idRol) === 1) return '/panel-usuario'
    if (Number(idRol) === 2) return '/panel-profesor'
    if (Number(idRol) === 3) return '/panel-administrador'
    return '/'
}

function Navbar({ usuarioActivo, cerrarSesion }) {

    const [abierto, setAbierto] = useState(false)
    const [perfilAbierto, setPerfilAbierto] = useState(false)

    const perfilRef = useRef(null)
    const location = useLocation()

    const inicial = usuarioActivo?.nombre?.charAt(0).toUpperCase() || '?'

    // CERRAR TODO AL CAMBIAR DE PAGINA O SECCION
    useEffect(() => {
        setAbierto(false)
        setPerfilAbierto(false)
    }, [location.pathname, location.hash])

    // CERRAR CON ESCAPE O AL HACER CLIC FUERA DEL PERFIL
    useEffect(() => {

        function alPresionar(e) {
            if (e.key === 'Escape') {
                setAbierto(false)
                setPerfilAbierto(false)
            }
        }

        function alHacerClic(e) {
            if (perfilRef.current && !perfilRef.current.contains(e.target)) {
                setPerfilAbierto(false)
            }
        }

        document.addEventListener('keydown', alPresionar)
        document.addEventListener('mousedown', alHacerClic)

        return () => {
            document.removeEventListener('keydown', alPresionar)
            document.removeEventListener('mousedown', alHacerClic)
        }

    }, [])

    const enlaceMenu = 'text-sm font-semibold text-muted hover:text-primary transition'

    return (

        <header className="sticky top-0 z-50 bg-soft/95 backdrop-blur border-b border-line">

            <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-6 py-4" aria-label="Principal">

                {/* LOGO */}

                <Link to="/" aria-label="PlayNoteMusic, inicio">
                    <Logo size={38} />
                </Link>

                {/* MENU ESCRITORIO */}

                <div className="hidden md:flex items-center gap-6">

                    {ENLACES.map((e) => (
                        <Link key={e.to} to={e.to} className={enlaceMenu}>
                            {e.texto}
                        </Link>
                    ))}

                </div>

                {/* SESION ESCRITORIO */}

                <div className="hidden md:flex items-center gap-3">

                    {usuarioActivo ? (

                        <div className="relative" ref={perfilRef}>

                            <button type="button" onClick={() => setPerfilAbierto(!perfilAbierto)} aria-haspopup="menu" aria-expanded={perfilAbierto} className="flex items-center gap-2.5 rounded-full border border-line bg-white pl-1.5 pr-3 py-1.5 hover:border-primary transition" >

                                <span className="relative w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center overflow-hidden">
                                    {inicial}
                                    {usuarioActivo.foto && (
                                        <img src={usuarioActivo.foto} alt="Foto de perfil"  className="absolute inset-0 w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }}/>
                                    )}

                                </span>

                                <span className="text-sm font-semibold text-ink max-w-[140px] truncate">
                                    {usuarioActivo.nombre}
                                </span>

                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`text-muted transition ${perfilAbierto ? 'rotate-180' : ''}`}>
                                    <path d="M6 9l6 6 6-6" />
                                </svg>

                            </button>

                            {/* MENU DEL PERFIL */}

                            {perfilAbierto && (

                                <div role="menu" className="absolute right-0 mt-2 w-56 bg-white border border-line rounded-2xl shadow-[0_16px_40px_rgba(15,23,42,0.15)] p-2">

                                    <div className="px-3 py-2 border-b border-line mb-1">

                                        <p className="text-sm font-bold text-ink truncate">
                                            {usuarioActivo.nombre}
                                        </p>

                                        {usuarioActivo.email && (
                                            <p className="text-xs text-muted truncate">
                                                {usuarioActivo.email}
                                            </p>
                                        )}

                                    </div>

                                    {/* MI PERFIL */}

                                    <Link
                                        to="/mi-perfil"
                                        role="menuitem"
                                        className="block px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:bg-soft transition"
                                    >
                                        Mi perfil
                                    </Link>

                                    {/* MI PANEL */}

                                    <Link
                                        to={rutaPanel(usuarioActivo.idRol)}
                                        role="menuitem"
                                        className="block px-3 py-2 rounded-lg text-sm font-semibold text-ink hover:bg-soft transition"
                                    >
                                        Mi panel
                                    </Link>

                                    {/* CERRAR SESION */}

                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={cerrarSesion}
                                        className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-red-700 hover:bg-red-50 transition"
                                    >
                                        Cerrar sesión
                                    </button>

                                </div>

                            )}

                        </div>

                    ) : (

                        <>
                            <Link to="/login" className="text-sm font-semibold text-primary-dark hover:underline">
                                Iniciar sesión
                            </Link>

                            <Link to="/registro" className="bg-primary hover:bg-primary-dark text-white text-sm font-bold px-5 py-3 rounded-xl transition">
                                Crear cuenta
                            </Link>
                        </>

                    )}

                </div>

                {/* BOTON HAMBURGUESA (MOVIL) */}

                <button type="button"onClick={() => setAbierto(!abierto)} aria-expanded={abierto}  aria-controls="menu-movil" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl border border-line bg-white text-ink">

                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        {abierto
                            ? <path d="M6 6l12 12M18 6L6 18" />
                            : <path d="M4 7h16M4 12h16M4 17h16" />
                        }
                    </svg>

                </button>

            </nav>

            {/* MENU MOVIL */}

            {abierto && (

                <div id="menu-movil" className="md:hidden border-t border-line bg-white px-6 py-5 flex flex-col gap-4">

                    {ENLACES.map((e) => (
                        <Link key={e.to} to={e.to} className="text-base font-semibold text-ink py-1">
                            {e.texto}
                        </Link>
                    ))}

                    <div className="flex flex-col gap-3 pt-4 border-t border-line">

                        {usuarioActivo ? (

                            <>

                                {/* USUARIO */}

                                <div className="flex items-center gap-3">

                                    <span className="relative w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center overflow-hidden">

                                        {inicial}

                                            {usuarioActivo.foto && (
                                                <img src={usuarioActivo.foto} alt="Foto de perfil" className="absolute inset-0 w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none' }}/>
                                            )}

                                    </span>

                                    <div>
                                        <p className="text-sm font-semibold text-ink">
                                            {usuarioActivo.nombre}
                                        </p>

                                        <p className="text-xs text-muted">
                                            {usuarioActivo.email}
                                        </p>
                                    </div>

                                </div>

                                {/* MI PERFIL */}

                                <Link
                                    to="/mi-perfil"
                                    className="text-base font-semibold text-ink py-1"
                                >
                                    Mi perfil
                                </Link>

                                {/* MI PANEL */}

                                <Link
                                    to={rutaPanel(usuarioActivo.idRol)}
                                    className="text-base font-semibold text-ink py-1"
                                >
                                    Mi panel
                                </Link>

                                {/* CERRAR SESION */}

                                <button
                                    onClick={cerrarSesion}
                                    className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-3 rounded-xl transition"
                                >
                                    Cerrar sesión
                                </button>

                            </>

                        ) : (

                            <>

                                <Link to="/login" className="text-sm font-semibold text-primary-dark text-center py-2">
                                    Iniciar sesión
                                </Link>

                                <Link to="/registro" className="bg-primary hover:bg-primary-dark text-white text-sm font-bold px-5 py-3 rounded-xl transition text-center">
                                    Crear cuenta
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}

        </header>
    )
}
export default Navbar
