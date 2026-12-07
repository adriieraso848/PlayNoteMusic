
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

function Registro() {

    const [nombre, setNombre] = useState('')
    const [correo, setCorreo] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')

    const navigate = useNavigate()


    function registrarUsuario(evento) {

        evento.preventDefault()

        let nombreIngresado = nombre.trim()
        let correoIngresado = correo.trim().toLowerCase()


        // VALIDAR NOMBRE
        if (nombreIngresado == '') {

            Swal.fire({
                icon: 'warning',
                title: 'Campo vacío',
                text: 'Por favor ingresa tu nombre'
            })

            return
        }


        // VALIDAR CORREO
        if (correoIngresado == '') {

            Swal.fire({
                icon: 'warning',
                title: 'Campo vacío',
                text: 'Por favor ingresa tu correo'
            })

            return
        }


        // VALIDAR FORMATO DEL CORREO
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoIngresado)) {

            Swal.fire({
                icon: 'error',
                title: 'Correo inválido',
                text: 'Ingresa un correo electrónico válido'
            })

            return
        }


        // VALIDAR CONTRASEÑA
        if (password == '') {

            Swal.fire({
                icon: 'warning',
                title: 'Campo vacío',
                text: 'Por favor ingresa una contraseña'
            })

            return
        }


        // CONFIRMAR CONTRASEÑA
        if (password2 == '') {

            Swal.fire({
                icon: 'warning',
                title: 'Campo vacío',
                text: 'Por favor confirma tu contraseña'
            })

            return
        }


        // COMPROBAR CONTRASEÑAS
        if (password != password2) {

            Swal.fire({
                icon: 'error',
                title: 'Contraseñas incorrectas',
                text: 'Las contraseñas no coinciden'
            })

            return
        }


        // OBTENER USUARIOS
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || []


        // COMPROBAR SI EL CORREO YA EXISTE
        let correoExiste = false

        for (let i = 0; i < usuarios.length; i++) {

            if (usuarios[i].correo.trim().toLowerCase() == correoIngresado) {

                correoExiste = true

                break
            }

        }


        if (correoExiste == true) {

            Swal.fire({
                icon: 'error',
                title: 'Correo ya registrado',
                text: 'Este correo ya está registrado'
            })

            return
        }


        // CREAR USUARIO
        let usuario = {

            nombre: nombreIngresado,
            correo: correoIngresado,
            contraseña: password

        }


        usuarios.push(usuario)


        // GUARDAR USUARIO
        localStorage.setItem('usuarios', JSON.stringify(usuarios))


        // CONFIRMAR REGISTRO
        Swal.fire({
            icon: 'success',
            title: '¡Registro exitoso!',
            text: 'Usuario registrado correctamente',
            confirmButtonText: 'Continuar'
        }).then(() => {

            navigate('/login')

        })

    }


    return (

        <section className="min-h-[calc(100vh-73px)] bg-[#F5F7FA] flex items-center justify-center px-6 py-12">

            <div className="bg-white rounded-3xl border border-[#DCEEFF] shadow-lg w-full max-w-md p-8 md:p-10">


                {/* TITULO */}
                <h1 className="text-3xl font-bold text-center text-[#16324F]">

                    Crea

                    <span className="text-[#2F80ED]">
                        {' '}tu cuenta
                    </span>

                </h1>


                {/* DESCRIPCION */}
                <p className="text-[#64748B] text-sm text-center mt-3 mb-8">

                    Toca tu instrumento favorito ahora mismo.

                </p>


                {/* FORMULARIO */}
                <form onSubmit={registrarUsuario} className="space-y-5" noValidate>


                    {/* NOMBRE */}
                    <div>

                        <label className="block text-sm font-medium text-[#16324F] mb-2">
                            Nombre completo
                        </label>

                        <input
                            type="text"
                            value={nombre}
                            onChange={(evento) => setNombre(evento.target.value)}
                            placeholder="Ingresa tu nombre"
                            className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 text-sm text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />

                    </div>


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
                            placeholder="Crea una contraseña"
                            className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 text-sm text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />

                    </div>


                    {/* CONFIRMAR CONTRASEÑA */}
                    <div>

                        <label className="block text-sm font-medium text-[#16324F] mb-2">
                            Confirmar contraseña
                        </label>

                        <input
                            type="password"
                            value={password2}
                            onChange={(evento) => setPassword2(evento.target.value)}
                            placeholder="Confirma tu contraseña"
                            className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 text-sm text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />

                    </div>


                    {/* BOTON */}
                    <button
                        type="submit"
                        className="w-full bg-[#2F80ED] hover:bg-[#16324F] transition text-white text-sm font-semibold rounded-xl py-3.5 mt-2"
                    >

                        CREAR CUENTA

                    </button>

                </form>


                {/* INICIAR SESION */}
                <p className="text-center text-[#64748B] text-sm mt-6">

                    ¿Ya tienes cuenta?

                    {' '}

                    <Link
                        to="/login"
                        className="text-[#2F80ED] font-semibold hover:text-[#16324F]"
                    >
                        Inicia sesión
                    </Link>

                </p>


            </div>

        </section>

    )

}

export default Registro
