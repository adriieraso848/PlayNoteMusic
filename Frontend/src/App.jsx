
import { Link, Routes, Route, useLocation } from 'react-router-dom'

import Inicio from './pages/Inicio.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import RecuperarPassword from './pages/RecuperarPassword.jsx'
import Cursos from './pages/Cursos.jsx'
import DetalleCurso from './pages/DetalleCurso.jsx'
import Inscripcion from './pages/Inscripcion.jsx'

import Roles from './pages/Roles.jsx'

import Usuarios from './pages/Admin/Usuarios.jsx'
import EditarUsuario from './pages/Admin/EditarUsuarios.jsx'

function App() {

    const location = useLocation()

    const ocultarMenu = ['/login', '/registro', '/recuperar-password'].includes(location.pathname)

    return (
        <>

            {/* ENCABEZADO */}
            {!ocultarMenu && (

                <header className="bg-white border-b border-[#DCEEFF]">

                    <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

                        <Link to="/" className="flex items-center gap-2 text-[#16324F]">

                            <span className="text-[#2F80ED] text-2xl">♫</span>

                            <span className="text-xl font-bold">
                                PlayNoteMusic
                            </span>

                        </Link>

                        <div className="flex items-center gap-8 text-sm font-medium">

                            <Link to="/cursos" className="hover:text-[#2F80ED]">
                                Cursos
                            </Link>

                            <Link to="/#beneficios" className="hover:text-[#2F80ED]">
                                Beneficios
                            </Link>

                            <Link to="/login" className="bg-[#2F80ED] text-white px-5 py-2 rounded-full">
                                Iniciar sesión
                            </Link>

                        </div>

                    </nav>

                </header>

            )}

            {/* RUTAS */}
            <Routes>

                <Route path="/" element={<Inicio />} />

                <Route path="/login" element={<Login />} />

                <Route path="/registro" element={<Registro />} />

                <Route path="/recuperar-password" element={<RecuperarPassword />} />

                <Route path="/cursos" element={<Cursos />} />

                <Route path="/detalle-curso" element={<DetalleCurso />} />

                <Route path="/inscripcion" element={<Inscripcion />} />

                {/* GESTIÓN DE ROLES */}
                <Route path="/roles" element={<Roles />} />

                {/* ADMINISTRACIÓN DE USUARIOS */}
                <Route path="/admin/usuarios" element={<Usuarios />} />

                <Route path="/admin/usuarios/editar/:id" element={<EditarUsuario />} />

            </Routes>

        </>
    )

}

export default App
