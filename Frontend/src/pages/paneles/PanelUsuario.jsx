import { Link } from 'react-router-dom'

function PanelUsuario() {

    return (

        <section className="min-h-screen bg-[#F5F7FA] px-6 py-12">

            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-[#16324F]">
                    Mi espacio musical
                </h1>

                <p className="text-[#64748B] mt-2">
                    Bienvenido a PlayNoteMusic. ¡Continúa aprendiendo música!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

                    <div className="bg-white rounded-2xl p-8 shadow-md border border-[#DCEEFF]">

                        <h2 className="text-xl font-bold text-[#16324F]">
                            Explorar cursos
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Descubre nuevos cursos y aprende a tocar tus instrumentos favoritos.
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
                            Mis inscripciones
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Consulta los cursos en los que estás inscrito.
                        </p>

                        <Link
                            to="/inscripcion"
                            className="inline-block mt-6 text-[#2F80ED] font-semibold"
                        >
                            Consultar →
                        </Link>

                    </div>

                    <div className="bg-white rounded-2xl p-8 shadow-md border border-[#DCEEFF]">

                        <h2 className="text-xl font-bold text-[#16324F]">
                            Mi aprendizaje
                        </h2>

                        <p className="text-[#64748B] mt-3">
                            Sigue descubriendo y desarrollando tus habilidades musicales.
                        </p>

                    </div>

                </div>

            </div>

        </section>

    )

}

export default PanelUsuario