
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";

function RecuperarPassword() {

    const navigate = useNavigate();

    const [correo, setCorreo] = useState("");
    const [codigo, setCodigo] = useState("");
    const [idRecuperacion, setIdRecuperacion] = useState("");
    const [nuevaPassword, setNuevaPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [paso, setPaso] = useState(1);


    // SOLICITAR CODIGO
    async function handleEnviarEnlace(evento) {
        evento.preventDefault();
        let correoIngresado = correo.trim().toLowerCase();
        if (correoIngresado == "") {
            Swal.fire({
                icon: "warning",
                title: "Correo obligatorio",
                text: "Ingresa tu correo electrónico."
            });
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoIngresado)) {
            Swal.fire({
                icon: "error",
                title: "Correo inválido",
                text: "Ingresa un correo válido."
            });
            return;
        }

        let respuesta = await fetch("http://localhost:3000/api/recuperaciones", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                correo: correoIngresado
            })
        });

        let datos = await respuesta.json();
        if (!respuesta.ok) {
            Swal.fire({
                icon: "error",
                title: "No se pudo enviar el código",
                text: datos.mensaje || "Ocurrió un error."
            });
            return;
        }
        setIdRecuperacion(datos.idRecuperacion);
        setCodigo("");
        setPaso(2);

        Swal.fire({
            icon: "success",
            title: "¡Código enviado!",
            text: "Revisa tu correo electrónico. El código tiene una validez de 15 minutos.",
            confirmButtonText: "Continuar"
        });
    }

    // GUARDAR NUEVA CONTRASEÑA
    async function handleGuardarPassword(evento) {
        evento.preventDefault();
        let codigoIngresado = codigo.trim();
        if (!/^\d{6}$/.test(codigoIngresado)) {
            Swal.fire({
                icon: "warning",
                title: "Código inválido",
                text: "Ingresa los 6 dígitos que recibiste en tu correo."
            });
            return;
        }

        if (nuevaPassword.length < 8) {
            Swal.fire({
                icon: "warning",
                title: "Contraseña corta",
                text: "La contraseña debe tener mínimo 8 caracteres."
            });
            return;
        }

        if (nuevaPassword != confirmarPassword) {
            Swal.fire({
                icon: "error",
                title: "Contraseñas diferentes",
                text: "Las contraseñas no coinciden."
            });
            return;
        }

        let respuesta = await fetch("http://localhost:3000/api/recuperaciones/restablecer", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idRecuperacion: idRecuperacion,
                codigo: codigoIngresado,
                nuevaPassword: nuevaPassword
            })
        });

        let datos = await respuesta.json();
        if (!respuesta.ok) {
            Swal.fire({
                icon: "error",
                title: "No se pudo actualizar",
                text: datos.mensaje || "Revisa el código e intenta nuevamente."
            });
            return;
        }

        setPaso(3);
        await Swal.fire({
            icon: "success",
            title: "¡Contraseña actualizada!",
            text: "Ya puedes iniciar sesión con tu nueva contraseña.",
            confirmButtonText: "Continuar"
        });
    }

    // SOLICITAR OTRO CODIGO
    function reenviarCodigo() {

        setCodigo("");
        setNuevaPassword("");
        setConfirmarPassword("");
        setIdRecuperacion("");
        setPaso(1);

    }
    return (
        <div className="min-h-screen w-full bg-[#F6F8FB] grid grid-cols-1 lg:grid-cols-2 p-4 md:p-6 gap-6">
            {/* PANEL IZQUIERDO */}
            <div className="bg-[#0F2742] text-white rounded-3xl overflow-hidden flex flex-col justify-between min-h-[480px]">

                <div className="p-8 md:p-12">

                    {/* LOGO */}
                    <Link to="/" className="inline-flex items-center gap-3">
                        <span className="text-4xl leading-none text-[#7B74FF] font-bold">
                            ♫
                        </span>
                        <span className="text-2xl font-bold tracking-tight">
                            PlayNote<span className="text-[#2F80ED]">Music</span>
                        </span>
                    </Link>
                    <div className="w-9 h-1 bg-[#6C63FF] rounded-full mt-12 mb-6" />
                    {paso === 1 && (
                        <>
                            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                                ¿Olvidaste tu <br />
                                <span className="text-[#2F80ED]">contraseña?</span>
                            </h1>

                            <p className="text-slate-300 text-base max-w-md">No te preocupes, te ayudamos a recuperarla.</p>
                        </>
                    )}
                    {paso === 2 && (
                        <>
                            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                                Crea tu nueva <br />
                                <span className="text-[#2F80ED]">contraseña.</span>
                            </h1>
                            <p className="text-slate-300 text-base max-w-md"> Mantén tu cuenta segura. </p>
                        </>
                    )}

                    {paso === 3 && (
                        <>
                            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                                Todo listo, <br />
                                <span className="text-[#2F80ED]">bienvenido de nuevo.</span>
                            </h1>
                            <p className="text-slate-300 text-base max-w-md">Tu cuenta vuelve a estar protegida.</p>
                        </>
                    )}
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
                    {/* BARRA DE PASOS */}
                    <div className="mb-6">

                        <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2"> PASO {paso} DE 3 </p>
                        <div className="grid grid-cols-3 gap-2">
                            <div className={`h-1 rounded-full ${paso >= 1 ? "bg-[#2F80ED]" : "bg-slate-200"}`} />
                            <div className={`h-1 rounded-full ${paso >= 2 ? "bg-[#2F80ED]" : "bg-slate-200"}`} />
                            <div className={`h-1 rounded-full ${paso === 3 ? "bg-emerald-500" : "bg-slate-200"}`} />
                        </div>
                    </div>

                    {/* PASO 1 */}
                    {paso === 1 && (
                        <form onSubmit={handleEnviarEnlace}>
                            <h2 className="text-2xl font-bold text-[#16324F] mb-2">¿Olvidaste tu contraseña?</h2>
                            <p className="text-xs text-slate-500 mb-6 leading-relaxed"> Escribe tu correo electrónico y te enviaremos un código de verificación.</p>
                            <div className="mb-6">
                                <label className="block text-xs font-semibold text-[#16324F] mb-1.5"> Correo electrónico </label>
                                <input type="email" placeholder="usuario@correo.com" value={correo} onChange={(evento) => setCorreo(evento.target.value)} required className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                            </div>

                            <button type="submit" className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer">  Enviar código →</button>
                            <div className="text-center mt-5">
                                <button type="button" onClick={() => navigate("/login")} className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer"> ← Volver al inicio de sesión</button>
                            </div>
                        </form>
                    )}

                    {/* PASO 2 */}
                    {paso === 2 && (

                        <form onSubmit={handleGuardarPassword}>
                            <h2 className="text-2xl font-bold text-[#16324F] mb-3">Restablecer contraseña</h2>
                            <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-3.5 py-2.5 text-xs mb-5 leading-relaxed">
                                <span className="font-semibold">Código válido por 15 minutos.</span>
                                {' '}Revisa tu correo electrónico.
                            </div>

                            {/* CODIGO */}
                            <div className="mb-4">
                                <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                                    Código de verificación
                                </label>
                                <input type="text" inputMode="numeric" maxLength="6" placeholder="000000"  value={codigo} onChange={(evento) => setCodigo(evento.target.value)}  required  className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 tracking-widest focus:outline-none focus:border-[#2F80ED]"/>
                            </div>

                            {/* NUEVA CONTRASEÑA */}
                            <div className="mb-4">
                                <label className="block text-xs font-semibold text-[#16324F] mb-1.5"> Nueva contraseña </label>
                                <div className="relative">
                                    <input type={mostrarPassword ? "text" : "password"}  placeholder="Mínimo 8 caracteres"  value={nuevaPassword}  onChange={(evento) => setNuevaPassword(evento.target.value)} required  className="w-full px-4 py-2.5 pr-12 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                                    <button type="button" onClick={() => setMostrarPassword(!mostrarPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer">
                                        {mostrarPassword ? "Ocultar" : "Ver"}
                                    </button>
                                </div>
                            </div>

                            {/* CONFIRMAR CONTRASEÑA */}
                            <div className="mb-5">
                                <label className="block text-xs font-semibold text-[#16324F] mb-1.5"> Confirmar contraseña </label>
                                <input type={mostrarPassword ? "text" : "password"} placeholder="Repite la contraseña"  value={confirmarPassword}  onChange={(evento) => setConfirmarPassword(evento.target.value)} required className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
                            </div>

                            <button
                                type="submit" className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer">
                                Actualizar contraseña →
                            </button>

                            <div className="text-center mt-4">
                                <button type="button"  onClick={reenviarCodigo} className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer">
                                    Solicitar otro código
                                </button>
                            </div>
                        </form>
                    )}

                    {/* PASO 3 */}
                    {paso === 3 && (

                        <div>
                            <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                                <span className="w-2 h-2 rounded-full bg-emerald-500" />  Recuperación completada
                            </div>
                            <h2 className="text-2xl font-bold text-[#16324F] mb-2">
                                ¡Contraseña actualizada!
                            </h2>
                            <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                                Tu contraseña se restableció correctamente. Ya puedes iniciar sesión con tu nueva contraseña.
                            </p>
                            <button type="button"  onClick={() => navigate("/login")}  className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer">
                                Ir a iniciar sesión →
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
export default RecuperarPassword;
