import { Link } from 'react-router-dom'

function PanelProfesor() {

    return (

        <section className="min-h-screen bg-[#F5F7FA] px-6 py-12">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-[#16324F]">
                    Panel del profesor
                </h1>

                <p className="text-[#64748B] mt-2">
                    Bienvenido a tu espacio de enseñanza musical.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <div className="bg-white rounded-2xl p-8 shadow-md border border-[#DCEEFF]">

                        <h2 className="text-xl font-bold text-[#16324F]">
                            Mis cursos
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Consulta y administra tus cursos de música.
                        </p>

                        <Link
                            to="/cursos"
                            className="inline-block mt-6 text-[#2F80ED] font-semibold"
                        >
                            Ver cursos →
                        </Link>

                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-md border border-[#DCEEFF]">

                        <h2 className="text-xl font-bold text-[#16324F]">
                            Estudiantes
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Espacio para consultar tus estudiantes.
                        </p>

                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-md border border-[#DCEEFF]">

                        <h2 className="text-xl font-bold text-[#16324F]">
                            Mi perfil
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Consulta tu información como profesor.
                        </p>

                    </div>

                </div>

            </div>

        </section>

    )

}

export default PanelProfesor