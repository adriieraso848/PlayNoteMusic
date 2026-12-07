
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'

function Inscripcion() {

    const navigate = useNavigate()

    // OBTENER USUARIO Y CURSO
    let usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')

    let cursoSeleccionado = JSON.parse(localStorage.getItem('cursoSeleccionado') || 'null')


    // DATOS DEL FORMULARIO
    const [nombre, setNombre] = useState(usuarioActivo ? usuarioActivo.nombre : '')
    const [apellido, setApellido] = useState('')
    const [codigo, setCodigo] = useState('')
    const [correo, setCorreo] = useState(usuarioActivo ? usuarioActivo.correo : '')
    const [curso] = useState(cursoSeleccionado ? cursoSeleccionado.nombre : '')


    // LISTA DE INSCRIPCIONES
    const [inscripciones, setInscripciones] = useState(
        JSON.parse(localStorage.getItem('inscripciones')) || []
    )

    const [mensajeExito, setMensajeExito] = useState(false)
    const [mostrarLista, setMostrarLista] = useState(false)


    // MOSTRAR INSCRIPCIONES
    function mostrarInscripciones() {

        let datos = JSON.parse(localStorage.getItem('inscripciones')) || []

        setInscripciones(datos)

        setMostrarLista(true)

    }


    // REGISTRAR INSCRIPCION
    async function inscribirse(evento) {

        evento.preventDefault()


        // COMPROBAR USUARIO
        if (usuarioActivo == null) {

            await Swal.fire({
                title: 'Inicia sesión',
                text: 'Debes iniciar sesión para inscribirte.',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })

            navigate('/login')

            return
        }


        // VALIDAR CAMPOS
        if (
            nombre.trim() == '' ||
            apellido.trim() == '' ||
            codigo.trim() == '' ||
            correo.trim() == ''
        ) {

            await Swal.fire({
                title: 'Campos vacíos',
                text: 'Completa todos los campos',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        if (cursoSeleccionado == null) {

            await Swal.fire({
                title: 'No hay curso seleccionado',
                text: 'Regresa al catálogo y selecciona un curso.',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })

            navigate('/cursos')

            return
        }


        // OBTENER INSCRIPCIONES
        let datos = JSON.parse(localStorage.getItem('inscripciones')) || []


        // COMPROBAR INSCRIPCION DUPLICADA
        let existeInscripcion = false

        for (let i = 0; i < datos.length; i++) {

            if (
                datos[i].correo.trim().toLowerCase() == correo.trim().toLowerCase() &&
                datos[i].curso == curso
            ) {

                existeInscripcion = true

                break
            }

        }


        if (existeInscripcion == true) {

            await Swal.fire({
                title: 'Ya estás inscrito',
                text: 'Ya tienes una inscripción registrada para este curso.',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            })

            return
        }


        // CREAR INSCRIPCION
        let nuevaInscripcion = {

            nombre: nombre.trim(),
            apellido: apellido.trim(),
            codigo: codigo.trim(),
            correo: correo.trim().toLowerCase(),
            curso: curso

        }


        datos.push(nuevaInscripcion)


        // GUARDAR INSCRIPCION
        localStorage.setItem('inscripciones', JSON.stringify(datos))

        setInscripciones(datos)


        // CONFIRMAR INSCRIPCION
        await Swal.fire({
            title: '¡Éxito!',
            text: 'Inscripción realizada correctamente',
            icon: 'success',
            confirmButtonText: 'Aceptar'
        })


        setMensajeExito(true)

        setMostrarLista(true)

        setApellido('')
        setCodigo('')

    }


    // COMPROBAR SESION Y CURSO
    if (usuarioActivo == null || cursoSeleccionado == null) {

        return (

            <section className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-6">

                <div className="bg-white border border-[#DCEEFF] rounded-2xl p-8 text-center max-w-md">

                    <h2 className="text-2xl font-bold text-[#16324F]">
                        No puedes realizar esta inscripción
                    </h2>

                    <p className="text-[#64748B] mt-3">
                        Inicia sesión y selecciona un curso antes de continuar.
                    </p>

                    <Link
                        to="/login"
                        className="inline-block mt-6 bg-[#2F80ED] hover:bg-[#16324F] text-white font-semibold px-7 py-3 rounded-full transition"
                    >
                        Iniciar sesión
                    </Link>

                    <Link
                        to="/cursos"
                        className="block mt-4 text-[#2F80ED] font-semibold"
                    >
                        Volver al catálogo
                    </Link>

                </div>

            </section>

        )

    }


    return (

        <div className="min-h-screen bg-[#F5F7FA] text-[#16324F]">

            <main className="max-w-7xl mx-auto px-6 py-12">


                {/* VOLVER */}
                <Link
                    to="/detalle-curso"
                    className="inline-block bg-[#DCEEFF] text-[#2F80ED] hover:bg-[#2F80ED] hover:text-white px-5 py-3 rounded-full font-semibold text-sm transition"
                >
                    ← Volver al curso
                </Link>


                {/* INFORMACION */}
                <section className="bg-white border border-[#DCEEFF] rounded-3xl p-8 mt-8 shadow-sm">

                    <h1 className="text-3xl font-bold text-[#16324F]">
                        Inscribirse al curso
                    </h1>

                    <p className="text-[#64748B] mt-3">
                        Completa tus datos para realizar la inscripción.
                    </p>


                    <div className="bg-[#DCEEFF] rounded-xl p-4 mt-6">

                        <p className="text-sm text-[#64748B]">
                            Curso seleccionado
                        </p>

                        <p className="text-lg font-bold text-[#16324F] mt-1">
                            {curso}
                        </p>

                    </div>


                    {/* FORMULARIO */}
                    <form onSubmit={inscribirse} className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-8">


                        <input
                            type="text"
                            value={nombre}
                            onChange={(evento) => setNombre(evento.target.value)}
                            placeholder="Nombre"
                            className="w-full p-3 rounded-xl bg-[#F5F7FA] border border-[#DCEEFF] text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />


                        <input
                            type="text"
                            value={apellido}
                            onChange={(evento) => setApellido(evento.target.value)}
                            placeholder="Apellido"
                            className="w-full p-3 rounded-xl bg-[#F5F7FA] border border-[#DCEEFF] text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />


                        <input
                            type="text"
                            value={codigo}
                            onChange={(evento) => setCodigo(evento.target.value)}
                            placeholder="Código del estudiante"
                            className="w-full p-3 rounded-xl bg-[#F5F7FA] border border-[#DCEEFF] text-[#16324F] focus:outline-none focus:border-[#2F80ED]"
                        />


                        <input
                            type="email"
                            value={correo}
                            readOnly
                            className="w-full p-3 rounded-xl bg-[#F5F7FA] border border-[#DCEEFF] text-[#64748B]"
                        />


                        <button
                            type="submit"
                            disabled={!nombre.trim() || !apellido.trim() || !codigo.trim()}
                            className="md:col-span-2 bg-[#2F80ED] hover:bg-[#16324F] disabled:bg-[#CBD5E1] disabled:cursor-not-allowed px-6 py-3 rounded-xl text-white font-bold transition"
                        >
                            Inscribirme
                        </button>

                    </form>


                    {/* MENSAJE DE EXITO */}
                    {mensajeExito && (

                        <div className="bg-[#DCFCE7] border border-[#16A34A]/30 rounded-xl p-5 mt-8">

                            <h2 className="text-[#166534] font-bold text-lg">
                                ¡Inscripción realizada con éxito!
                            </h2>

                            <p className="text-[#166534] mt-2">
                                Ya haces parte del curso {curso}. Puedes comenzar a aprender cuando quieras.
                            </p>

                        </div>

                    )}


                    {/* VER INSCRIPCIONES */}
                    <button
                        type="button"
                        onClick={mostrarInscripciones}
                        className="bg-[#16324F] hover:bg-[#2F80ED] px-6 py-3 rounded-xl text-white font-bold mt-6 transition"
                    >
                        Ver inscripciones
                    </button>


                    {/* LISTA */}
                    {mostrarLista && (

                        <div className="mt-8">

                            <h3 className="text-xl font-bold text-[#16324F] mb-5">
                                Inscripciones registradas
                            </h3>

                            {inscripciones.length == 0 ? (

                                <p className="text-[#64748B]">
                                    No hay inscripciones.
                                </p>

                            ) : (

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    {inscripciones.map((inscripcion, indice) => (

                                        <div
                                            key={indice}
                                            className="bg-[#F5F7FA] border border-[#DCEEFF] rounded-2xl p-5"
                                        >

                                            <p className="font-semibold text-[#16324F]">
                                                Estudiante: {inscripcion.nombre} {inscripcion.apellido}
                                            </p>

                                            <p className="text-[#64748B] mt-2">
                                                Código: {inscripcion.codigo}
                                            </p>

                                            <p className="text-[#64748B]">
                                                Correo: {inscripcion.correo}
                                            </p>

                                            <p className="text-[#2F80ED] font-semibold mt-2">
                                                Curso: {inscripcion.curso}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                    )}

                </section>


            </main>


            <footer className="bg-[#16324F] text-white text-center py-7 px-4">

                <p className="text-sm">
                    © 2026 PLAYNOTEMUSIC - HECHO PARA QUIENES AMAN LA MÚSICA
                </p>

            </footer>

        </div>

    )

}

export default Inscripcion
