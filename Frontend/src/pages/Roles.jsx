4import { useState, useEffect } from 'react'
import Swal from 'sweetalert2'

function Roles() {

    const [roles, setRoles] = useState([])

    const [nombre, setNombre] = useState('')
    const [descripcion, setDescripcion] = useState('')

    const [idEditar, setIdEditar] = useState(null)


    // CONSULTAR LOS ROLES
    async function obtenerRoles() {

        try {

            const respuesta = await fetch('http://localhost:3000/api/roles')

            const datos = await respuesta.json()

            if (!respuesta.ok) {
                throw new Error(datos.mensaje || 'Error al consultar los roles')
            }

            setRoles(datos)

        } catch (error) {

            console.log('Error:', error.message)

        }

    }


    // CARGAR LOS ROLES AL ABRIR LA PAGINA
    useEffect(() => {

        obtenerRoles()

    }, [])


    // LIMPIAR FORMULARIO
    function limpiarFormulario() {

        setNombre('')
        setDescripcion('')
        setIdEditar(null)

    }


    // GUARDAR O ACTUALIZAR UN ROL
    async function guardarRol(evento) {

        evento.preventDefault()

        if (nombre.trim() === '') {

            Swal.fire({
                icon: 'warning',
                title: 'Campo obligatorio',
                text: 'Ingresa el nombre del rol.'
            })

            return
        }

        let url = 'http://localhost:3000/api/roles'
        let metodo = 'POST'

        if (idEditar !== null) {

            url = url + '/' + idEditar
            metodo = 'PUT'

        }

        try {

            const respuesta = await fetch(url, {

                method: metodo,

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    nombre: nombre.trim(),
                    descripcion: descripcion.trim()
                })

            })

            const datos = await respuesta.json()

            if (!respuesta.ok) {

                throw new Error(datos.mensaje || 'No se pudo guardar el rol')

            }

            Swal.fire({
                icon: 'success',
                title: 'Correcto',
                text: datos.mensaje
            })

            limpiarFormulario()
            obtenerRoles()

        } catch (error) {

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.message
            })

        }

    }


    // CARGAR LOS DATOS PARA EDITAR
    function editarRol(rol) {

        setIdEditar(rol.id)
        setNombre(rol.nombre)
        setDescripcion(rol.descripcion || '')

    }


    // ELIMINAR UN ROL
    async function eliminarRol(id) {

        const confirmacion = await Swal.fire({

            icon: 'warning',
            title: '¿Eliminar rol?',
            text: 'Esta acción no se puede deshacer.',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'

        })

        if (!confirmacion.isConfirmed) {
            return
        }

        try {

            const respuesta = await fetch(
                'http://localhost:3000/api/roles/' + id,
                {
                    method: 'DELETE'
                }
            )

            const datos = await respuesta.json()

            if (!respuesta.ok) {

                throw new Error(datos.mensaje || 'No se pudo eliminar el rol')

            }

            Swal.fire({
                icon: 'success',
                title: 'Correcto',
                text: datos.mensaje
            })

            obtenerRoles()

        } catch (error) {

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: error.message
            })

        }

    }


    return (

        <section className="min-h-screen bg-[#F5F7FA] px-6 py-12">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-[#16324F] mb-2">
                    Administración de roles
                </h1>

                <p className="text-[#64748B] mb-8">
                    Gestiona los roles de los usuarios de PlayNoteMusic.
                </p>


                {/* FORMULARIO */}

                <div className="bg-white rounded-2xl border border-[#DCEEFF] shadow-lg p-6 mb-8">

                    <h2 className="text-xl font-bold text-[#16324F] mb-5">

                        {idEditar === null ? 'Registrar nuevo rol' : 'Actualizar rol'}

                    </h2>


                    <form onSubmit={guardarRol}>

                        <div className="grid md:grid-cols-2 gap-5">

                            <div>

                                <label className="block text-sm font-medium text-[#16324F] mb-2">
                                    Nombre del rol
                                </label>

                                <input
                                    type="text"
                                    value={nombre}
                                    onChange={(evento) => setNombre(evento.target.value)}
                                    placeholder="Ejemplo: Estudiante"
                                    className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 outline-none focus:border-[#2F80ED]"
                                />

                            </div>


                            <div>

                                <label className="block text-sm font-medium text-[#16324F] mb-2">
                                    Descripción
                                </label>

                                <input
                                    type="text"
                                    value={descripcion}
                                    onChange={(evento) => setDescripcion(evento.target.value)}
                                    placeholder="Describe el rol"
                                    className="w-full bg-[#F5F7FA] border border-[#DCEEFF] rounded-xl px-4 py-3 outline-none focus:border-[#2F80ED]"
                                />

                            </div>

                        </div>


                        <div className="flex gap-3 mt-6">

                            <button
                                type="submit"
                                className="bg-[#2F80ED] hover:bg-[#16324F] text-white px-6 py-3 rounded-xl font-semibold"
                            >

                                {idEditar === null ? 'Registrar rol' : 'Guardar cambios'}

                            </button>


                            {idEditar !== null && (

                                <button
                                    type="button"
                                    onClick={limpiarFormulario}
                                    className="bg-gray-200 hover:bg-gray-300 text-[#16324F] px-6 py-3 rounded-xl"
                                >
                                    Cancelar
                                </button>

                            )}

                        </div>

                    </form>

                </div>


                {/* TABLA DE ROLES */}

                <div className="bg-white rounded-2xl border border-[#DCEEFF] shadow-lg p-6">

                    <h2 className="text-xl font-bold text-[#16324F] mb-5">
                        Roles registrados
                    </h2>


                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>

                                <tr className="border-b border-[#DCEEFF] text-[#16324F]">

                                    <th className="p-4">ID</th>
                                    <th className="p-4">Nombre</th>
                                    <th className="p-4">Descripción</th>
                                    <th className="p-4">Acciones</th>

                                </tr>

                            </thead>


                            <tbody>

                                {roles.length === 0 ? (

                                    <tr>

                                        <td colSpan="4" className="text-center p-6 text-[#64748B]">
                                            No hay roles registrados.
                                        </td>

                                    </tr>

                                ) : (

                                    roles.map((rol) => (

                                        <tr key={rol.id} className="border-b border-[#DCEEFF]">

                                            <td className="p-4">{rol.id}</td>

                                            <td className="p-4 font-semibold text-[#16324F]">
                                                {rol.nombre}
                                            </td>

                                            <td className="p-4 text-[#64748B]">
                                                {rol.descripcion}
                                            </td>

                                            <td className="p-4">

                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => editarRol(rol)}
                                                        className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg"
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        onClick={() => eliminarRol(rol.id)}
                                                        className="bg-red-100 text-red-700 px-3 py-2 rounded-lg"
                                                    >
                                                        Eliminar
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </section>

    )

}

export default Roles