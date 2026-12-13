import { useEffect } from 'react'
import { Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom'
import Swal from 'sweetalert2'

import Navbar from './pages/Navbar.jsx'

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import RecuperarPassword from './pages/RecuperarPassword.jsx'
import Cursos from './pages/Cursos.jsx'
import DetalleCurso from './pages/DetalleCurso.jsx'
import Inscripcion from './pages/Inscripcion.jsx'

import Roles from './pages/Roles.jsx'

import Usuarios from './pages/Admin/Usuarios.jsx'
import EditarUsuario from './pages/Admin/EditarUsuarios.jsx'

import PanelAdministrador from './pages/paneles/PanelAdministrador.jsx'
import PanelProfesor from './pages/paneles/PanelProfesor.jsx'
import PanelUsuario from './pages/paneles/PanelUsuario.jsx'
import MiPerfil from './pages/MiPerfil.jsx'


// PROTEGER LAS RUTAS SEGUN EL ROL
function ProtegerRuta({ children, rolPermitido }) {
    let token = localStorage.getItem('token')
    let usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')

    // COMPROBAR SI INICIO SESION
    if (!token || usuarioActivo == null) {
        return <Navigate to="/login" replace />
    }

    // COMPROBAR EL ROL
    if (Number(usuarioActivo.idRol) != rolPermitido) {
        let rutaUsuario = '/login'
        if (Number(usuarioActivo.idRol) == 1) {
            rutaUsuario = '/panel-usuario'
        }
        if (Number(usuarioActivo.idRol) == 2) {
            rutaUsuario = '/panel-profesor'
        }
        if (Number(usuarioActivo.idRol) == 3) {
            rutaUsuario = '/panel-administrador'
        }
        return <Navigate to={rutaUsuario} replace />
    }
    return children
}


function App() {

    const location = useLocation()
    const navigate = useNavigate()

    // OBTENER USUARIO ACTIVO
    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')
    const ocultarMenu = ['/login', '/registro', '/recuperar-password'].includes(location.pathname)


    // IR A LA SECCION DEL MENU (#lecciones, #como-funciona, etc.)
    useEffect(() => {
        if (location.hash) {
            document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' })
        } else {
            window.scrollTo(0, 0)
        }
    }, [location.pathname, location.hash])


    // CERRAR SESION
    async function cerrarSesion() {
        const confirmacion = await Swal.fire({
            icon: 'warning',
            title: '¿Cerrar sesión?',
            text: '¿Estás seguro de que deseas salir de tu cuenta?',
            showCancelButton: true,
            confirmButtonText: 'Sí, cerrar sesión',
            cancelButtonText: 'Cancelar',
            confirmButtonColor: '#2563EB'
        })

        if (!confirmacion.isConfirmed) {
            return
        }

        // ELIMINAR DATOS DE LA SESION
        localStorage.removeItem('token')
        localStorage.removeItem('usuarioActivo')
        await Swal.fire({
            icon: 'success',
            title: 'Sesión cerrada',
            text: 'Has cerrado sesión correctamente.',
            showConfirmButton: false,
            timer: 1200
        })
        navigate('/login')
    }


    return (
        <>
            {!ocultarMenu && (
                <Navbar usuarioActivo={usuarioActivo} cerrarSesion={cerrarSesion} />
            )}

            <Routes>

                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/recuperar-password" element={<RecuperarPassword />} />
                <Route path="/cursos" element={<Cursos />} />
                <Route path="/detalle-curso" element={<DetalleCurso />} />
                <Route path="/inscripcion" element={<Inscripcion />} />


                {/* GESTION DE ROLES: SOLO ADMINISTRADOR */}

                <Route path="/roles" element={<ProtegerRuta rolPermitido={3}> <Roles /> </ProtegerRuta>} />

                {/* ADMINISTRACION DE USUARIOS: SOLO ADMINISTRADOR */}

                <Route path="/admin/usuarios" element={<ProtegerRuta rolPermitido={3}> <Usuarios /> </ProtegerRuta>} />
                <Route path="/admin/usuarios/editar/:id" element={<ProtegerRuta rolPermitido={3}> <EditarUsuario /> </ProtegerRuta>} />

                {/* PANELES SEGUN EL ROL */}

                <Route path="/panel-administrador" element={<ProtegerRuta rolPermitido={3}><PanelAdministrador /></ProtegerRuta>} />
                <Route path="/panel-profesor" element={<ProtegerRuta rolPermitido={2}><PanelProfesor /></ProtegerRuta>} />
                <Route path="/panel-usuario" element={<ProtegerRuta rolPermitido={1}><PanelUsuario /></ProtegerRuta>} />

                <Route path="/mi-perfil"element={ <ProtegerRuta> <MiPerfil /> </ProtegerRuta>}/>
            </Routes>
        </>
    )
}
export default App