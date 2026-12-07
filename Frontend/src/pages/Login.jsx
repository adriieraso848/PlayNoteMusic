
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Swal from 'sweetalert2'

function Login() {

    const [correo, setCorreo] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()


    function iniciarSesion(evento) {

        evento.preventDefault()

        let correoIngresado = correo.trim().toLowerCase()
        let contraseñaIngresada = password


        // VALIDAR CORREO VACIO
        if (correoIngresado == '') {

            Swal.fire({
                icon: 'warning',
                title: 'Campo obligatorio',
                text: 'Ingresa tu correo electrónico.',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // VALIDAR FORMATO DEL CORREO
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoIngresado)) {

            Swal.fire({
                icon: 'error',
                title: 'Correo inválido',
                text: 'Ingresa un correo electrónico válido.',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // VALIDAR CONTRASEÑA
        if (contraseñaIngresada == '') {

            Swal.fire({
                icon: 'warning',
                title: 'Contraseña requerida',
                text: 'Ingresa tu contraseña.',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // OBTENER USUARIOS REGISTRADOS
        let usuariosRegistrados =
            JSON.parse(localStorage.getItem('usuarios')) || []


        let usuarioActivo = null


        // BUSCAR USUARIO
        for (let i = 0; i < usuariosRegistrados.length; i++) {

            if (
                usuariosRegistrados[i].correo.trim().toLowerCase() == correoIngresado &&
                usuariosRegistrados[i].contraseña == contraseñaIngresada
            ) {

                usuarioActivo = usuariosRegistrados[i]

                break
            }

        }


        // VALIDAR CREDENCIALES
        if (usuarioActivo == null) {

            Swal.fire({
                icon: 'error',
                title: 'Inicio de sesión fallido',
                text: 'El correo o la contraseña no coinciden con ninguna cuenta registrada.',
                confirmButtonText: 'Intentar nuevamente'
            })

            return
        }


        // GUARDAR USUARIO ACTIVO SIN CONTRASEÑA
        let datosUsuario = { ...usuarioActivo }

        delete datosUsuario.contraseña

        localStorage.setItem(
            'usuarioActivo',
            JSON.stringify(datosUsuario)
        )


        // MENSAJE DE BIENVENIDA
        Swal.fire({
            icon: 'success',
            title: '¡Bienvenido!',
            text: 'Inicio de sesión exitoso.',
            showConfirmButton: false,
            timer: 1200
        })


        // REDIRIGIR A CURSOS
        setTimeout(function () {

            navigate('/cursos')

        }, 1200)

    }


    return (

        <section className="min-h-[calc(100vh-73px)] bg-[#F5F7FA] flex items-center justify-center px-6 py-12">

            <div className="bg-white rounded-3xl border border-[#DCEEFF] shadow-lg w-full max-w-md p-8 md:p-10">

                <h1 className="text-3xl font-bold text-center text-[#16324F]">

                    Bienvenido

                    <span className="text-[#2F80ED]">
                        {' '}de vuelta
                    </span>

                </h1>


                <p className="text-[#64748B] text-sm text-center mt-3 mb-8">
                    Retoma tu curso justo donde lo dejaste.
                </p>


                {/* FORMULARIO */}
                <form onSubmit={iniciarSesion} className="space-y-5" noValidate>

                    {/* CORREO */}
                    <div>

                        <label className="block text-sm font-medium text-[#16324F] mb-2">
                            Correo electrónico
                        </label>

                        <input
                            type="email"
                            value={correo}
                            onChange={(evento) => setCorreo(evento.target.value)}
                            placeholder="Ingresa tu correo"
                            className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 text-sm text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />

                    </div>


                    {/* CONTRASEÑA */}
                    <div>

                        <label className="block text-sm font-medium text-[#16324F] mb-2">
                            Contraseña
                        </label>

                        <input
                            type="password"
                            value={password}
                            onChange={(evento) => setPassword(evento.target.value)}
                            placeholder="Ingresa tu contraseña"
                            className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 text-sm text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />

                    </div>


                    {/* BOTON */}
                    <button
                        type="submit"
                        className="w-full bg-[#2F80ED] hover:bg-[#16324F] transition text-white text-sm font-semibold rounded-xl py-3.5 mt-3"
                    >
                        INICIAR SESIÓN
                    </button>

                </form>


                {/* RECUPERAR CONTRASEÑA */}
                <div className="text-center mt-6">

                    <Link
                        to="/recuperar-password"
                        className="text-[#64748B] hover:text-[#2F80ED] text-sm transition"
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>

                </div>


                {/* REGISTRO */}
                <p className="text-center text-[#64748B] text-sm mt-5">

                    ¿No tienes cuenta?{' '}

                    <Link
                        to="/registro"
                        className="text-[#2F80ED] font-semibold hover:text-[#16324F]"
                    >
                        Regístrate
                    </Link>

                </p>

            </div>

        </section>

    )

}

export default Login
