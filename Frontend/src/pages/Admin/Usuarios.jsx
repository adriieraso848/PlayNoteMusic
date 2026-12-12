import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Usuarios() {

    const [usuarios, setUsuarios] = useState([]);

    let Navigate = useNavigate();

    useEffect(() => {
        traerdatos();
    }, []);

    // CONSULTAR USUARIOS

    async function traerdatos() {

        let token = localStorage.getItem("token");

        let respuesta = await fetch("http://localhost:3000/api/usuarios", {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        let datos = await respuesta.json();

        if (respuesta.ok) {
            setUsuarios(datos.respuesta);
        }
        else {
            alert(datos.mensaje);
        }
    }

    // LLEVAR A ACTUALIZAR

    function llevarActualizar(id) {
        Navigate("/admin/usuarios/editar/" + id);
    }

    // DESACTIVAR CUENTA

    async function desactivarUsuario(id) {

        let confirmar = window.confirm("¿Desea desactivar esta cuenta?");

        if (confirmar) {

            let token = localStorage.getItem("token");

            let respuesta = await fetch("http://localhost:3000/api/usuarios/" + id, {
                method: "DELETE",
                headers: {
                    "Authorization": "Bearer " + token
                }
            });

            let datos = await respuesta.json();

            alert(datos.mensaje);

            if (respuesta.ok) {
                traerdatos();
            }
        }
    }

    return (

        <div className="min-h-screen bg-[#F5F7FA] md:flex">

            {/* MENÚ LATERAL */}

            <aside className="w-full bg-[#16324F] p-6 text-white md:min-h-screen md:w-64">

                <div className="mb-10">
                    <h1 className="text-2xl font-bold">
                        ♪ PlayNoteMusic
                    </h1>

                    <p className="mt-2 text-sm text-blue-200">
                        Panel administrativo
                    </p>
                </div>

                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-blue-200">
                    Administración
                </p>

                <Link
                    to="/admin/usuarios"
                    className="block rounded-xl bg-[#2F80ED] px-4 py-3 font-semibold text-white"
                >
                    Usuarios
                </Link>

                <div className="mt-10 border-t border-blue-900 pt-5">
                    <p className="text-sm text-blue-200">
                        Gestión de cuentas de PlayNoteMusic
                    </p>
                </div>

            </aside>

            {/* CONTENIDO PRINCIPAL */}

            <main className="min-w-0 flex-1 p-5 md:p-8">

                {/* ENCABEZADO */}

                <header className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-center">

                    <div>
                        <p className="text-sm font-semibold text-[#2F80ED]">
                            PLAYNOTEMUSIC / ADMINISTRACIÓN
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-[#16324F]">
                            Gestión de usuarios
                        </h2>

                        <p className="mt-2 text-[#64748B]">
                            Administra las cuentas registradas en la plataforma.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
                        <p className="text-sm text-[#64748B]">
                            Panel
                        </p>
                        <p className="font-bold text-[#16324F]">
                            Administrador
                        </p>
                    </div>

                </header>

                {/* TARJETAS DE RESUMEN */}

                <div className="mb-8 grid grid-cols-1 gap-5 md:grid-cols-3">

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-[#64748B]">
                            Usuarios registrados
                        </p>

                        <h3 className="mt-3 text-4xl font-bold text-[#2F80ED]">
                            {usuarios.length}
                        </h3>

                        <p className="mt-2 text-sm text-[#64748B]">
                            Total de cuentas consultadas.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-[#64748B]">
                            Administración
                        </p>

                        <h3 className="mt-3 text-xl font-bold text-[#8B7CF6]">
                            Control de cuentas
                        </h3>

                        <p className="mt-2 text-sm text-[#64748B]">
                            Consulta y actualiza la información.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-[#64748B]">
                            Seguridad
                        </p>

                        <h3 className="mt-3 text-xl font-bold text-[#16A34A]">
                            Acceso protegido
                        </h3>

                        <p className="mt-2 text-sm text-[#64748B]">
                            Las operaciones requieren autorización.
                        </p>
                    </div>

                </div>

                {/* TABLA DE USUARIOS */}

                <section className="rounded-2xl bg-white p-5 shadow-sm md:p-7">

                    <div className="mb-6">
                        <h3 className="text-xl font-bold text-[#16324F]">
                            Usuarios registrados
                        </h3>

                        <p className="mt-1 text-sm text-[#64748B]">
                            Información de las cuentas de la plataforma.
                        </p>
                    </div>

                    <div className="overflow-x-auto">

                        <table className="w-full text-left">

                            <thead>
                                <tr className="border-b border-slate-200 bg-[#F5F7FA] text-sm text-[#64748B]">
                                    <th className="p-4">ID</th>
                                    <th className="p-4">Nombre</th>
                                    <th className="p-4">Correo</th>
                                    <th className="p-4">Estado</th>
                                    <th className="p-4">Rol</th>
                                    <th className="p-4">Acciones</th>
                                </tr>
                            </thead>

                            <tbody>

                                {usuarios.length === 0 ? (

                                    <tr>
                                        <td colSpan="6" className="p-8 text-center text-[#64748B]">
                                            No hay usuarios registrados.
                                        </td>
                                    </tr>

                                ) : (

                                    usuarios.map((usuario) => (

                                        <tr
                                            key={usuario.idUsuario}
                                            className="border-b border-slate-100 text-sm hover:bg-blue-50"
                                        >

                                            <td className="p-4 font-semibold text-[#16324F]">
                                                {usuario.idUsuario}
                                            </td>

                                            <td className="p-4 text-[#16324F]">
                                                {usuario.nombre} {usuario.apellido}
                                            </td>

                                            <td className="p-4 text-[#64748B]">
                                                {usuario.email}
                                            </td>

                                            <td className="p-4">
                                                <span className="rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-semibold text-[#16324F]">
                                                    {usuario.estadoCuenta}
                                                </span>
                                            </td>

                                            <td className="p-4 text-[#64748B]">
                                                {usuario.idRol}
                                            </td>

                                            <td className="p-4">
                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => llevarActualizar(usuario.idUsuario)}
                                                        className="rounded-lg bg-[#2F80ED] px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                                                    >
                                                        Editar
                                                    </button>

                                                    <button
                                                        onClick={() => desactivarUsuario(usuario.idUsuario)}
                                                        className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-200"
                                                    >
                                                        Desactivar
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </section>

                <p className="mt-6 text-center text-sm text-[#64748B]">
                    PlayNoteMusic · Administración de usuarios
                </p>

            </main>

        </div>

    );
}