
import { Link } from 'react-router-dom'

function PanelAdministrador() {

    return (

        <section className="min-h-screen bg-[#F5F8FF] px-6 py-12">

            <div className="max-w-7xl mx-auto">

                {/* ENCABEZADO */}

                <div className="mb-10">

                    <p className="text-sm font-bold tracking-widest text-[#2863ED]">
                        PLAYNOTEMUSIC / ADMINISTRACIÓN
                    </p>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-[#17233D] mt-3">
                        Panel de administración
                    </h1>

                    <p className="text-[#64748B] mt-3">
                        Bienvenido al espacio de administración de PlayNoteMusic.
                        Gestiona los usuarios y roles de la plataforma.
                    </p>

                </div>

                {/* TARJETAS DE ADMINISTRACION */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">

                    {/* GESTION DE USUARIOS */}

                    <Link
                        to="/admin/usuarios"
                        className="group bg-white rounded-3xl border border-[#E5EBF5] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                    >

                        <div className="w-14 h-14 rounded-2xl bg-[#EAF0FF] flex items-center justify-center text-3xl">
                            👥
                        </div>

                        <h2 className="text-2xl font-bold text-[#17233D] mt-6">
                            Gestión de usuarios
                        </h2>

                        <p className="text-[#64748B] mt-3 leading-relaxed">
                            Consulta las cuentas registradas, actualiza sus datos,
                            asigna roles y administra el estado de los usuarios.
                        </p>

                        <span className="inline-block mt-7 text-[#2863ED] font-bold group-hover:translate-x-2 transition">
                            Administrar usuarios →
                        </span>

                    </Link>

                    {/* GESTION DE ROLES */}

                    <Link
                        to="/roles"
                        className="group bg-white rounded-3xl border border-[#E5EBF5] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                    >

                        <div className="w-14 h-14 rounded-2xl bg-[#FFF2D9] flex items-center justify-center text-3xl">
                            🛡️
                        </div>

                        <h2 className="text-2xl font-bold text-[#17233D] mt-6">
                            Gestión de roles
                        </h2>

                        <p className="text-[#64748B] mt-3 leading-relaxed">
                            Crea, consulta, actualiza y elimina los roles
                            disponibles en PlayNoteMusic.
                        </p>

                        <span className="inline-block mt-7 text-[#2863ED] font-bold group-hover:translate-x-2 transition">
                            Administrar roles →
                        </span>

                    </Link>

                </div>

            </div>

        </section>

    )

}

export default PanelAdministrador
