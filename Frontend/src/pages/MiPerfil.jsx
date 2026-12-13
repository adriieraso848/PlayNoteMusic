
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Swal from 'sweetalert2'

function MiPerfil({ actualizarUsuario }) {

    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')

    const [idPerfil, setIdPerfil] = useState(null)
    const [telefono, setTelefono] = useState('')
    const [foto, setFoto] = useState('')
    const [descripcion, setDescripcion] = useState('')
    const [cargando, setCargando] = useState(true)
    const [guardando, setGuardando] = useState(false)

    // ACTUALIZAR FOTO EN LA SESION
    function actualizarFoto(fotoNueva) {

        let usuarioActualizado = {
            ...usuarioActivo,
            foto: fotoNueva
        }

        localStorage.setItem(
            'usuarioActivo',
            JSON.stringify(usuarioActualizado)
        )

        actualizarUsuario(usuarioActualizado)
    }

    // OBTENER PERFIL
    useEffect(() => {
        obtenerPerfil()
    }, [])

    async function obtenerPerfil() {

        let token = localStorage.getItem('token')

        try {

            let respuesta = await fetch('http://localhost:3000/api/perfiles', {
                method: 'GET',
                headers: {
                    'Authorization': 'Bearer ' + token
                }
            })

            let datos = await respuesta.json()

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || 'No se pudo consultar el perfil')
            }

            let perfiles = datos.respuesta || []

            let perfil = perfiles.find(
                p => Number(p.IdUsuario) === Number(usuarioActivo.idUsuario)
            )

            if (perfil) {

                setIdPerfil(perfil.IdPerfil)
                setTelefono(perfil.telefono || '')
                setFoto(perfil.foto || '')
                setDescripcion(perfil.descripcion || '')

                actualizarFoto(perfil.foto || '')

            }

        } catch (error) {

            console.log(error)

            await Swal.fire({
                icon: 'error',
                title: 'No se pudo cargar el perfil',
                text: error.message,
                confirmButtonColor: '#2863ED'
            })

        } finally {

            setCargando(false)

        }
    }

    // GUARDAR PERFIL
    async function guardarPerfil() {

        let token = localStorage.getItem('token')

        setGuardando(true)

        try {

            let respuesta = await fetch(
                idPerfil
                    ? 'http://localhost:3000/api/perfiles/' + idPerfil
                    : 'http://localhost:3000/api/perfiles',
                {
                    method: idPerfil ? 'PUT' : 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + token
                    },
                    body: JSON.stringify({
                        telefono: telefono,
                        foto: foto,
                        descripcion: descripcion
                    })
                }
            )

            let datos = await respuesta.json()

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || 'No se pudo guardar el perfil')
            }

            if (datos.respuesta) {
                setIdPerfil(datos.respuesta.IdPerfil)
            }

            // ACTUALIZAR FOTO EN EL NAVBAR
            actualizarFoto(datos.respuesta?.foto || foto)

            await Swal.fire({
                icon: 'success',
                title: idPerfil ? '¡Perfil actualizado!' : '¡Perfil creado!',
                text: 'Tu información se guardó correctamente.',
                confirmButtonText: '¡Perfecto!',
                confirmButtonColor: '#2863ED'
            })

        } catch (error) {

            console.log(error)

            await Swal.fire({
                icon: 'error',
                title: 'No se pudo guardar',
                text: error.message,
                confirmButtonColor: '#2863ED'
            })

        } finally {

            setGuardando(false)

        }
    }

    if (cargando) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F5F8FF]">
                <p className="text-[#2863ED] font-semibold">
                    Cargando tu perfil...
                </p>
            </div>
        )
    }

    return (

        <section className="min-h-screen bg-[#F5F8FF] px-6 py-12">

            <div className="max-w-3xl mx-auto">

                <div className="bg-white rounded-3xl shadow-lg border border-[#E5EBF5] p-7 md:p-10">

                    {/* ENCABEZADO */}

                    <p className="text-sm font-bold tracking-widest text-[#2863ED]">
                        PLAYNOTEMUSIC
                    </p>

                    <h1 className="text-3xl font-extrabold text-[#17233D] mt-3">
                        Mi perfil
                    </h1>

                    <p className="text-[#64748B] mt-2">
                        Personaliza tu espacio y comparte un poco sobre ti.
                    </p>

                    {/* INFORMACION DE LA CUENTA */}

                    <div className="mt-8 bg-[#F5F8FF] rounded-2xl p-5 flex items-center gap-4">

                        <div className="w-16 h-16 rounded-full overflow-hidden bg-[#2863ED] flex items-center justify-center text-white text-2xl font-bold">

                            {foto ? (
                                <img
                                    src={foto}
                                    alt="Foto de perfil"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                usuarioActivo.nombre?.charAt(0).toUpperCase()
                            )}

                        </div>

                        <div>
                            <h2 className="font-bold text-[#17233D] text-lg">
                                {usuarioActivo.nombre} {usuarioActivo.apellido}
                            </h2>

                            <p className="text-sm text-[#64748B]">
                                {usuarioActivo.email}
                            </p>
                        </div>

                    </div>

                    {/* FOTO */}

                    <div className="mt-8">

                        <label className="block font-semibold text-[#17233D] mb-2">
                            Fotografía de perfil
                        </label>

                        <input
                            type="text"
                            placeholder="Pega aquí la URL de tu fotografía"
                            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#2863ED]"
                            value={foto}
                            onChange={(e) => setFoto(e.target.value)}
                        />

                        {foto && (

                            <div className="mt-5 flex flex-col items-center bg-[#F5F8FF] rounded-2xl p-5">

                                <p className="text-sm font-semibold text-[#64748B] mb-3">
                                    Vista previa de tu fotografía
                                </p>

                                <img
                                    src={foto}
                                    alt="Vista previa"
                                    className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none'
                                    }}
                                />

                            </div>

                        )}

                    </div>

                    {/* TELEFONO */}

                    <div className="mt-6">

                        <label className="block font-semibold text-[#17233D] mb-2">
                            Teléfono
                        </label>

                        <input
                            type="text"
                            placeholder="Escribe tu teléfono"
                            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#2863ED]"
                            value={telefono}
                            onChange={(e) => setTelefono(e.target.value)}
                        />

                    </div>

                    {/* DESCRIPCION */}

                    <div className="mt-6">

                        <label className="block font-semibold text-[#17233D] mb-2">
                            Sobre mí
                        </label>

                        <textarea
                            placeholder="Cuéntanos algo sobre ti y tu relación con la música"
                            className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#2863ED]"
                            rows="4"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                        />

                    </div>

                    {/* BOTONES */}

                    <div className="flex flex-col sm:flex-row gap-3 mt-8">

                        <button
                            onClick={guardarPerfil}
                            disabled={guardando}
                            className="flex-1 bg-[#2863ED] hover:bg-[#194CC5] disabled:opacity-60 text-white font-bold rounded-xl p-3 transition"
                        >
                            {guardando ? 'Guardando...' : 'Guardar cambios'}
                        </button>

                        <Link
                            to="/"
                            className="flex-1 text-center bg-[#EAF0FF] hover:bg-blue-100 text-[#17233D] font-bold rounded-xl p-3 transition"
                        >
                            Volver al inicio
                        </Link>

                    </div>

                </div>

            </div>

        </section>

    )
}

export default MiPerfil
