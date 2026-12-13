import { Link } from 'react-router-dom'

function PanelAdministrador() {

    return (

        <section className="min-h-screen bg-[#F5F7FA] px-6 py-12">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-[#16324F]">
                    Panel de administración
                </h1>

                <p className="text-[#64748B] mt-2">
                    Bienvenido al área de administración de PlayNoteMusic.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <Link
                        to="/roles"
                        className="bg-white rounded-2xl p-8 shadow-md border border-[#DCEEFF] hover:shadow-lg transition"
                    >

                        <h2 className="text-xl font-bold text-[#16324F]">
                            Gestión de roles
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Crear, consultar, actualizar y eliminar roles.
                        </p>

                        <span className="inline-block mt-6 text-[#2F80ED] font-semibold">
                            Administrar →
                        </span>

                    </Link>

                </div>

            </div>

        </section>

    )

}

export default PanelAdministrador