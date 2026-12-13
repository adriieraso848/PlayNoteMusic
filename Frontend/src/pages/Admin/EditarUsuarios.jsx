import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";

export default function EditarUsuario() {

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [email, setEmail] = useState("");

    const [idRol, setIdRol] = useState("1");

    let { id } = useParams();

    let Navigate = useNavigate();

    useEffect(() => {
        traerdatos();
    }, [id]);

    // CONSULTAR USUARIO

    async function traerdatos() {

        let token = localStorage.getItem("token");

        let respuesta = await fetch("http://localhost:3000/api/usuarios/" + id, {
            method: "GET",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        let datos = await respuesta.json();

        if (respuesta.ok) {

            setNombre(datos.respuesta.nombre);
            setApellido(datos.respuesta.apellido);
            setEmail(datos.respuesta.email);
            setIdRol(String(datos.respuesta.idRol));

        }
        else {
            alert(datos.mensaje);
        }
    }

    // ACTUALIZAR USUARIO

    async function actualizar() {

        let token = localStorage.getItem("token");

        let respuesta = await fetch("http://localhost:3000/api/usuarios/" + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                nombre: nombre,
                apellido: apellido,
                email: email,
                idRol: Number(idRol)
            })
        });

        let datos = await respuesta.json();

        alert(datos.mensaje);

        if (respuesta.ok) {
            Navigate("/admin/usuarios");
        }
    }

    return (

        <div className="flex min-h-screen items-center justify-center bg-[#F5F7FA] p-5">

            <div className="w-full max-w-xl rounded-2xl bg-white p-7 shadow-lg md:p-10">

                <div className="mb-8">
                    <p className="font-semibold text-[#2F80ED]">
                        PLAYNOTEMUSIC
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-[#16324F]">
                        Actualizar usuario
                    </h2>

                    <p className="mt-2 text-sm text-[#64748B]">
                        Modifica la información de esta cuenta.
                    </p>
                </div>

                <label className="mb-2 block font-semibold text-[#16324F]">
                    Nombre
                </label>

                <input
                    type="text"
                    placeholder="Escriba el nombre"
                    className="mb-5 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#2F80ED]"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                />

                <label className="mb-2 block font-semibold text-[#16324F]">
                    Apellido
                </label>

                <input
                    type="text"
                    placeholder="Escriba el apellido"
                    className="mb-5 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#2F80ED]"
                    value={apellido}
                    onChange={(e) => setApellido(e.target.value)}
                />

                <label className="mb-2 block font-semibold text-[#16324F]">
                    Correo electrónico
                </label>

                <input
                    type="email"
                    placeholder="Escriba el correo"
                    className="mb-7 w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#2F80ED]"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label className="mb-2 block font-semibold text-[#16324F]">
                    Rol del usuario
                </label>

                <select
                    className="mb-7 w-full rounded-xl border border-slate-200 p-3"
                    value={idRol}
                    onChange={(e) => setIdRol(e.target.value)}
                >
                    <option value="1">Estudiante</option>
                    <option value="2">Profesor</option>
                    <option value="3">Administrador</option>
                </select>

                <div className="flex flex-col gap-3 sm:flex-row">

                    <button
                        onClick={actualizar}
                        className="flex-1 rounded-xl bg-[#2F80ED] p-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Guardar cambios
                    </button>

                    <Link
                        to="/admin/usuarios"
                        className="flex-1 rounded-xl bg-[#DCEEFF] p-3 text-center font-semibold text-[#16324F] hover:bg-blue-100"
                    >
                        Cancelar
                    </Link>
                </div>
            </div>
        </div>
    );
}