
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

function RecuperarPassword() {

    const [nuevaContraseña, setNuevaContraseña] = useState('')
    const [confirmarContraseña, setConfirmarContraseña] = useState('')

    const navigate = useNavigate()


    async function restablecerContraseña(evento) {

        evento.preventDefault()


        // VALIDAR CAMPOS VACIOS
        if (nuevaContraseña == '' || confirmarContraseña == '') {

            await Swal.fire({
                title: 'Campos vacíos',
                text: 'Completa todos los campos',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // COMPROBAR CONTRASEÑAS
        if (nuevaContraseña != confirmarContraseña) {

            await Swal.fire({
                title: 'Error',
                text: 'Las contraseñas no coinciden',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // OBTENER USUARIOS
        let usuarios = JSON.parse(localStorage.getItem('usuarios')) || []


        if (usuarios.length == 0) {

            await Swal.fire({
                title: 'Error',
                text: 'No hay usuarios registrados',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // SOLICITAR CORREO
        let resultado = await Swal.fire({

            title: 'Restablecer contraseña',

            text: 'Escribe el correo de tu cuenta',

            input: 'email',

            inputPlaceholder: 'correo@ejemplo.com',

            icon: 'question',

            showCancelButton: true,

            confirmButtonText: 'Continuar',

            cancelButtonText: 'Cancelar'

        })


        if (!resultado.isConfirmed) {

            return

        }


        let correo = resultado.value.trim().toLowerCase()


        // BUSCAR USUARIO
        let usuarioEncontrado = null

        for (let i = 0; i < usuarios.length; i++) {

            if (usuarios[i].correo.trim().toLowerCase() == correo) {

                usuarioEncontrado = usuarios[i]

                break

            }

        }


        // VALIDAR CORREO
        if (usuarioEncontrado == null) {

            await Swal.fire({
                title: 'Correo no encontrado',
                text: 'El correo no está registrado',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // ACTUALIZAR CONTRASEÑA
        usuarioEncontrado.contraseña = nuevaContraseña


        // GUARDAR CAMBIOS
        localStorage.setItem('usuarios', JSON.stringify(usuarios))


        // CONFIRMAR CAMBIO
        await Swal.fire({
            title: '¡Éxito!',
            text: 'Contraseña restablecida correctamente',
            icon: 'success',
            confirmButtonText: 'Aceptar'
        })


        // VOLVER AL LOGIN
        navigate('/login')

    }


    return (

        <section className="min-h-[calc(100vh-73px)] bg-[#F5F7FA] flex items-center justify-center px-6 py-12">

            <div className="w-full max-w-md bg-white border border-[#DCEEFF] rounded-3xl shadow-lg p-8 md:p-10">


                {/* TITULO */}
                <h1 className="text-3xl md:text-4xl font-bold text-center text-[#16324F]">

                    Recupera tu cuenta

                </h1>


                <p className="text-center text-[#64748B] text-sm mt-4 mb-8">

                    Crea una nueva contraseña para continuar disfrutando de PlayNoteMusic.

                </p>


                {/* FORMULARIO */}
                <form onSubmit={restablecerContraseña} className="space-y-5">


                    {/* NUEVA CONTRASEÑA */}
                    <div>

                        <label className="block text-sm font-medium text-[#16324F] mb-2">

                            Nueva contraseña

                        </label>

                        <input
                            type="password"
                            value={nuevaContraseña}
                            onChange={(evento) => setNuevaContraseña(evento.target.value)}
                            placeholder="Nueva contraseña"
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
                            value={confirmarContraseña}
                            onChange={(evento) => setConfirmarContraseña(evento.target.value)}
                            placeholder="Confirma tu contraseña"
                            className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 text-sm text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />

                    </div>


                    {/* BOTON RESTABLECER */}
                    <button
                        type="submit"
                        className="w-full bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold rounded-xl py-3.5 transition mt-5"
                    >

                        RESTABLECER CONTRASEÑA

                    </button>


                </form>


                {/* CANCELAR */}
                <div className="flex justify-center mt-6">

                    <button
                        onClick={() => navigate('/login')}
                        className="text-[#64748B] hover:text-[#2F80ED] text-sm font-medium transition"
                    >

                        Cancelar

                    </button>

                </div>


            </div>

        </section>

    )

}

export default RecuperarPassword
