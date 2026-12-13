
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Registro() {

    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");
    const [password2, setPassword2] = useState("");

    async function registrarUsuario(evento) {

        evento.preventDefault();

        let nombreIngresado = nombre.trim();
        let apellidoIngresado = apellido.trim();
        let correoIngresado = correo.trim().toLowerCase();

        // VALIDAR CAMPOS
        if (nombreIngresado == "" || apellidoIngresado == "" || correoIngresado == "" || password == "" || password2 == "") {
            Swal.fire({
                icon: "warning",
                title: "Campos obligatorios",
                text: "Por favor completa todos los campos."
            });
            return;
        }

        // VALIDAR CORREO
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoIngresado)) {
            Swal.fire({
                icon: "error",
                title: "Correo inválido",
                text: "Ingresa un correo electrónico válido."
            });
            return;
        }

        // VALIDAR CONTRASEÑA
        if (password.length < 8) {
            Swal.fire({
                icon: "warning",
                title: "Contraseña corta",
                text: "La contraseña debe tener mínimo 8 caracteres."
            });
            return;
        }

        // CONFIRMAR CONTRASEÑA
        if (password != password2) {
            Swal.fire({
                icon: "error",
                title: "Contraseñas diferentes",
                text: "Las contraseñas no coinciden."
            });
            return;
        }

        // ENVIAR DATOS AL BACKEND
        let respuesta = await fetch("http://localhost:3000/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre: nombreIngresado,
                apellido: apellidoIngresado,
                email: correoIngresado,
                contraseña: password
            })
        });

        let datos = await respuesta.json();

        // COMPROBAR RESPUESTA
        if (!respuesta.ok) {
            Swal.fire({
                icon: "error",
                title: "No se pudo registrar",
                text: datos.mensaje || "Ocurrió un error al registrar el usuario."
            });
            return;
        }

        // CONFIRMAR REGISTRO
        await Swal.fire({
            icon: "success",
            title: "¡Registro exitoso!",
            text: "Tu cuenta fue creada correctamente.",
            confirmButtonText: "Continuar"
        });

        navigate("/login");

    }
    return (

        <div className="min-h-screen w-full bg-[#F6F8FB] grid grid-cols-1 lg:grid-cols-2 p-4 md:p-6 gap-6">

            {/* PANEL IZQUIERDO */}
            <div className="bg-[#0F2742] text-white rounded-3xl overflow-hidden flex flex-col justify-between min-h-[480px]">
                <div className="p-8 md:p-12">

                    {/* LOGO */}
                    <Link to="/" className="inline-flex items-center gap-3">
                        <span className="text-4xl leading-none text-[#7B74FF] font-bold"> ♫</span>
                        <span className="text-2xl font-bold tracking-tight"> PlayNote
                            <span className="text-[#2F80ED]">Music</span>
                        </span>
                    </Link>

                    <div className="w-9 h-1 bg-[#6C63FF] rounded-full mt-12 mb-6" />
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                        Comienza tu <br />
                        <span className="text-[#2F80ED]">
                            aventura musical.
                        </span>

                    </h1>
                    <p className="text-slate-300 text-base max-w-md">
                        Crea tu cuenta y descubre todo lo que puedes aprender con la música.
                    </p>
                </div>

                {/* PIANO */}
                <div className="relative h-32 w-full flex gap-1 pt-2">

                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#2F80ED] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#7B74FF] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />
                    <div className="flex-1 bg-[#1B3554] rounded-b-lg" />

                    <div className="absolute top-0 left-[7.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
                    <div className="absolute top-0 left-[17.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
                    <div className="absolute top-0 left-[37.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
                    <div className="absolute top-0 left-[47.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
                    <div className="absolute top-0 left-[67.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
                    <div className="absolute top-0 left-[77.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
                    <div className="absolute top-0 left-[87.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />

                </div>

            </div>

            {/* PANEL DERECHO */}
            <div className="flex items-center justify-center p-4">

                <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-100 p-7 md:p-9">

                    <h2 className="text-2xl font-bold text-[#16324F] mb-2">
                        Crear una cuenta
                    </h2>

                    <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                        Regístrate para comenzar tu aprendizaje musical.
                    </p>

                    {/* FORMULARIO */}
                    <form onSubmit={registrarUsuario}>

                        {/* NOMBRE */}
                        <div className="mb-4">

                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Nombre
                            </label>
                            <input type="text" placeholder="Ingresa tu nombre" value={nombre} onChange={(evento) => setNombre(evento.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        {/* APELLIDO */}
                        <div className="mb-4">
                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Apellido
                            </label>
                            <input type="text" placeholder="Ingresa tu apellido" value={apellido} onChange={(evento) => setApellido(evento.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        {/* CORREO */}
                        <div className="mb-4">
                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Correo electrónico
                            </label>
                            <input type="email" placeholder="usuario@correo.com" value={correo} onChange={(evento) => setCorreo(evento.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        {/* CONTRASEÑA */}
                        <div className="mb-4">
                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Contraseña
                            </label>
                            <input type="password" placeholder="Mínimo 8 caracteres" value={password} onChange={(evento) => setPassword(evento.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        {/* CONFIRMAR CONTRASEÑA */}
                        <div className="mb-5">

                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Confirmar contraseña
                            </label>
                            <input type="password" placeholder="Repite tu contraseña" value={password2} onChange={(evento) => setPassword2(evento.target.value)}  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        <button type="submit" className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer">
                            Crear cuenta →
                        </button>
                    </form>

                    {/* IR AL LOGIN */}
                    <div className="text-center mt-5">
                        <p className="text-xs text-slate-500">
                            ¿Ya tienes una cuenta?
                        </p>
                        <Link to="/login"  className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer">
                            Inicia sesión
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Registro;
