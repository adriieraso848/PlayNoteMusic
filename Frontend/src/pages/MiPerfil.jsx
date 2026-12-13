
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function MiPerfil() {

    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo') || 'null')

    const [idPerfil, setIdPerfil] = useState(null)
    const [telefono, setTelefono] = useState('')
    const [foto, setFoto] = useState('')
    const [descripcion, setDescripcion] = useState('')
    const [cargando, setCargando] = useState(true)

    // OBTENER PERFIL
    useEffect(() => {
        obtenerPerfil()
    }, [])

    async function obtenerPerfil() {

        let token = localStorage.getItem('token')

        let respuesta = await fetch('http://localhost:3000/api/perfiles', {
            headers: {
                'Authorization': 'Bearer ' + token
            }
        })

        let datos = await respuesta.json()

        if (respuesta.ok) {

            let perfiles = datos.respuesta || []

            let perfil = perfiles.find(
                p => Number(p.IdUsuario) === Number(usuarioActivo.idUsuario)
            )

            if (perfil) {
                setIdPerfil(perfil.IdPerfil)
                setTelefono(perfil.telefono || '')
                setFoto(perfil.foto || '')
                setDescripcion(perfil.descripcion || '')
            }

        } else {
            alert(datos.mensaje)
        }

        setCargando(false)
    }

    // GUARDAR PERFIL
    async function guardarPerfil() {

        let token = localStorage.getItem('token')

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

        alert(datos.mensaje)

        if (respuesta.ok) {
            if (datos.respuesta) {
                setIdPerfil(datos.respuesta.IdPerfil)
            } else {
                obtenerPerfil()
            }
        }
    }

    if (cargando) {
        return <p className="p-10 text-center">Cargando perfil...</p>
    }

    return (

        <section className="min-h-screen bg-[#F5F8FF] px-6 py-12">

            <div className="max-w-3xl mx-auto">

                <div className="bg-white rounded-3xl shadow-sm border border-[#E5EBF5] p-7 md:p-10">

                    <p className="text-sm font-bold tracking-widest text-[#2863ED]">
                        PLAYNOTEMUSIC
                    </p>

                    <h1 className="text-3xl font-extrabold text-[#17233D] mt-3">
                        Mi perfil
                    </h1>

                    <p className="text-[#64748B] mt-2">
                        Administra tu información personal.
                    </p>

                    {/* DATOS DE LA CUENTA */}

                    <div className="mt-8 bg-[#F5F8FF] rounded-2xl p-5">

                        <h2 className="font-bold text-[#17233D] text-lg">
                            {usuarioActivo.nombre} {usuarioActivo.apellido}
                        </h2>

                        <p className="text-sm text-[#64748B] mt-1">
                            {usuarioActivo.email}
                        </p>

                    </div>

                    {/* FOTO */}

                    <div className="mt-7">

                        <label className="block font-semibold text-[#17233D] mb-2">
                            Foto de perfil (URL)
                        </label>

                        <input
                            type="text"
                            placeholder="Pega aquí la dirección de tu foto"
                            className="w-full rounded-xl border border-slate-200 p-3"
                            value={foto}
                            onChange={(e) => setFoto(e.target.value)}
                        />

                        {foto && (
                            <img
                                src={foto}
                                alt="Foto de perfil"
                                className="w-24 h-24 mt-4 rounded-full object-cover border-4 border-[#EAF0FF]"
                            />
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
                            className="w-full rounded-xl border border-slate-200 p-3"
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
                            className="w-full rounded-xl border border-slate-200 p-3"
                            rows="4"
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                        />

                    </div>

                    {/* BOTONES */}

                    <div className="flex flex-col sm:flex-row gap-3 mt-8">

                        <button
                            onClick={guardarPerfil}
                            className="flex-1 bg-[#2863ED] hover:bg-[#194CC5] text-white font-bold rounded-xl p-3"
                        >
                            Guardar perfil
                        </button>

                        <Link
                            to="/"
                            className="flex-1 text-center bg-[#EAF0FF] hover:bg-blue-100 text-[#17233D] font-bold rounded-xl p-3"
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
