
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

function Login() {
    const navigate = useNavigate();

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");

    async function iniciarSesion(evento) {
        evento.preventDefault();
        let correoIngresado = correo.trim().toLowerCase();

        // VALIDAR CAMPOS
        if (correoIngresado == "" || password == "") {
            Swal.fire({
                icon: "warning",
                title: "Campos obligatorios",
                text: "Ingresa tu correo y contraseña."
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

        // CONSULTAR AL BACKEND
        let respuesta = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: correoIngresado,
                contraseña: password
            })
        });

        let datos = await respuesta.json();

        // COMPROBAR CREDENCIALES
        if (!respuesta.ok) {
            Swal.fire({
                icon: "error",
                title: "Inicio de sesión fallido",
                text: datos.mensaje || "Correo o contraseña incorrectos."
            });
            return;
        }

        // COMPROBAR DATOS RECIBIDOS
        if (!datos.token || !datos.usuario) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "El servidor no devolvió los datos necesarios."
            });
            return;
        }

        // IDENTIFICAR EL PANEL SEGUN EL ROL
        let ruta = "";
        if (Number(datos.usuario.idRol) == 1) {
            ruta = "/panel-usuario";
        } else if (Number(datos.usuario.idRol) == 2) {
            ruta = "/panel-profesor";
        } else if (Number(datos.usuario.idRol) == 3) {
            ruta = "/panel-administrador";
        }

        // COMPROBAR ROL
        if (ruta == "") {
            Swal.fire({
                icon: "error",
                title: "Rol no reconocido",
                text: "No se encontró un panel para este usuario."
            });
            return;
        }

        // GUARDAR DATOS DEL USUARIO
        let usuarioActivo = {
            ...datos.usuario,
            // Mantener compatibilidad con Inscripcion.jsx
            correo: datos.usuario.email
        };

        // GUARDAR TOKEN
        localStorage.setItem("token", datos.token);
        // GUARDAR USUARIO
        localStorage.setItem(
            "usuarioActivo",
            JSON.stringify(usuarioActivo)
        );

        // MENSAJE DE BIENVENIDA
        await Swal.fire({
            icon: "success",
            title: "¡Bienvenido!",
            text: "Inicio de sesión exitoso.",
            showConfirmButton: false,
            timer: 1200
        });

        // REDIRIGIR SEGUN EL ROL
        navigate(ruta);
    }

    return (
        <div className="min-h-screen w-full bg-[#F6F8FB] grid grid-cols-1 lg:grid-cols-2 p-4 md:p-6 gap-6">

            {/* PANEL IZQUIERDO */}
            <div className="bg-[#0F2742] text-white rounded-3xl overflow-hidden flex flex-col justify-between min-h-[480px]">
                <div className="p-8 md:p-12">

                    {/* LOGO */}
                    <Link to="/" className="inline-flex items-center gap-3">
                        <span className="text-4xl leading-none text-[#7B74FF] font-bold">  ♫</span>
                        <span className="text-2xl font-bold tracking-tight"> PlayNote<span className="text-[#2F80ED]">Music</span></span>
                    </Link>

                    <div className="w-9 h-1 bg-[#6C63FF] rounded-full mt-12 mb-6" />
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                        Qué bueno <br />
                        <span className="text-[#2F80ED]">
                            tenerte aquí.
                        </span>
                    </h1>

                    <p className="text-slate-300 text-base max-w-md">
                        Inicia sesión y continúa aprendiendo lo que más te gusta.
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
                        ¡Bienvenido de nuevo!
                    </h2>

                    <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                        Ingresa tus datos para acceder a tu cuenta.
                    </p>

                    {/* FORMULARIO */}
                    <form onSubmit={iniciarSesion}>

                        {/* CORREO */}
                        <div className="mb-5">

                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Correo electrónico
                            </label>
                            <input type="email" placeholder="usuario@correo.com" value={correo} onChange={(evento) => setCorreo(evento.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        {/* CONTRASEÑA */}
                        <div className="mb-5">
                            <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                Contraseña
                            </label>
                            <input type="password" placeholder="Ingresa tu contraseña" value={password} onChange={(evento) => setPassword(evento.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                        </div>

                        {/* RECUPERAR CONTRASEÑA */}
                        <div className="text-right mb-5">
                            <Link to="/recuperar-password" className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer">
                                ¿Olvidaste tu contraseña?
                            </Link>
                        </div>

                        {/* BOTON */}
                        <button type="submit" className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer">
                            Iniciar sesión →
                        </button>
                    </form>

                    {/* REGISTRO */}
                    <div className="text-center mt-5">
                        <p className="text-xs text-slate-500">
                            ¿Todavía no tienes cuenta?
                        </p>

                        <Link to="/registro" className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer">
                            Crear una cuenta
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Login;
