import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function RecuperarPassword() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [codigo, setCodigo] = useState("");
  const [idRecuperacion, setIdRecuperacion] = useState("");
  const [token, setToken] = useState("");
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [paso, setPaso] = useState(1);
  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);

  useEffect(() => {
    const parametros = new URLSearchParams(window.location.search);
    const idUrl = parametros.get("idRecuperacion");
    const tokenUrl = parametros.get("token");

    if (idUrl && tokenUrl) {
      setIdRecuperacion(idUrl);
      setToken(tokenUrl);
      setPaso(2);
    }
  }, []);

  async function handleEnviarEnlace(e) {
    e.preventDefault();
    setMensaje("");
    setEsError(false);

    const respuesta = await fetch("http://localhost:3000/api/recuperaciones", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ correo: correo }),
    });

    const datos = await respuesta.json();

    if (respuesta.ok) {
      setIdRecuperacion(datos.idRecuperacion);
      setToken(datos.tokenRecuperacion);
      setMensaje("Te enviamos un código de verificación a tu correo.");
      setPaso(2);
    } else {
      setEsError(true);
      setMensaje(datos.mensaje || "No se pudo enviar el código.");
    }
  }

  async function handleGuardarPassword(e) {
    e.preventDefault();
    setMensaje("");
    setEsError(false);

    if (nuevaPassword !== confirmarPassword) {
      setEsError(true);
      setMensaje("Las contraseñas no coinciden.");
      return;
    }

    const respuesta = await fetch("http://localhost:3000/api/recuperaciones/restablecer", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idRecuperacion: idRecuperacion,
        token: token,
        codigo: codigo,
        nuevaPassword: nuevaPassword,
      }),
    });

    const datos = await respuesta.json();

    if (respuesta.ok) {
      setMensaje("");
      setPaso(3);
    } else {
      setEsError(true);
      setMensaje(datos.mensaje || "No se pudo restablecer la contraseña.");
    }
  }

  return (
    <div className="min-h-screen w-full bg-[#F6F8FB] grid grid-cols-1 lg:grid-cols-2 p-4 md:p-6 gap-6">
      {/* Panel izquierdo azul oscuro a pantalla completa */}
      <div className="bg-[#0F2742] text-white rounded-3xl overflow-hidden flex flex-col justify-between min-h-[480px]">
        <div className="p-8 md:p-12">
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
              <p className="text-slate-300 text-base max-w-md">
                No te preocupes, te ayudamos a recuperarla.
              </p>
            </>
          )}

          {paso === 2 && (
            <>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                Crea tu nueva <br />
                <span className="text-[#2F80ED]">contraseña.</span>
              </h1>
              <p className="text-slate-300 text-base max-w-md">
                Mantén tu cuenta segura.
              </p>
            </>
          )}

          {paso === 3 && (
            <>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                Todo listo, <br />
                <span className="text-[#2F80ED]">bienvenido de nuevo.</span>
              </h1>
              <p className="text-slate-300 text-base max-w-md">
                Tu cuenta vuelve a estar protegida.
              </p>
            </>
          )}
        </div>

        {/* Piano inferior con teclas base y teclas negras encima */}
        <div className="relative h-32 w-full flex gap-1 pt-2">
          {/* 10 teclas base */}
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

          {/* Teclas negras superiores */}
          <div className="absolute top-0 left-[7.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
          <div className="absolute top-0 left-[17.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
          <div className="absolute top-0 left-[37.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
          <div className="absolute top-0 left-[47.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
          <div className="absolute top-0 left-[67.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
          <div className="absolute top-0 left-[77.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
          <div className="absolute top-0 left-[87.5%] w-[4.5%] h-20 bg-[#081728] rounded-b-md" />
        </div>
      </div>

      {/* Lado derecho libre con la tarjeta centrada */}
      <div className="flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-100 p-7 md:p-9">
          {/* Barra superior de pasos */}
          <div className="mb-6">
            <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase mb-2">
              PASO {paso} DE 3
            </p>
            <div className="grid grid-cols-3 gap-2">
              <div
                className={`h-1 rounded-full ${
                  paso === 3 ? "bg-emerald-500" : paso >= 1 ? "bg-[#2F80ED]" : "bg-slate-200"
                }`}
              />
              <div
                className={`h-1 rounded-full ${
                  paso === 3 ? "bg-emerald-500" : paso >= 2 ? "bg-[#2F80ED]" : "bg-slate-200"
                }`}
              />
              <div
                className={`h-1 rounded-full ${
                  paso === 3 ? "bg-emerald-500" : "bg-slate-200"
                }`}
              />
            </div>
          </div>

          {/* PASO 1: Solicitar código */}
          {paso === 1 && (
            <form onSubmit={handleEnviarEnlace}>
              <h2 className="text-2xl font-bold text-[#16324F] mb-2">
                ¿Olvidaste tu contraseña?
              </h2>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                Escribe tu correo electrónico y te enviaremos un código de verificación al correo registrado.
              </p>

              <div className="mb-6">
                <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  placeholder="usuario@correo.com"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  required
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer"
              >
                Enviar código →
              </button>

              <div className="text-center mt-5">
                <button
                  type="button"
                  onClick={() => navigate("/login")}
                  className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer"
                >
                  ← Volver al inicio de sesión
                </button>
              </div>
            </form>
          )}

          {/* PASO 2: Restablecer contraseña */}
          {paso === 2 && (
            <form onSubmit={handleGuardarPassword}>
              <h2 className="text-2xl font-bold text-[#16324F] mb-3">
                Restablecer contraseña
              </h2>

              <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-3.5 py-2.5 text-xs mb-5 leading-relaxed">
                <span className="font-semibold">Código válido por 15 minutos.</span> Revisa tu correo electrónico.
              </div>

              <div className="mb-4">
                <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                  Código de verificación
                </label>
                <input
                  type="text"
                  placeholder="0 0 0 0 0 0"
                  value={codigo}
                  onChange={(e) => setCodigo(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 tracking-widest focus:outline-none focus:border-[#2F80ED]"
                />
              </div>

              <div className="mb-4">
                <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                  Nueva contraseña
                </label>
                <div className="relative">
                  <input
                    type={mostrarPassword ? "text" : "password"}
                    placeholder="Mínimo 8 caracteres"
                    value={nuevaPassword}
                    onChange={(e) => setNuevaPassword(e.target.value)}
                    required
                    className="w-full px-4 py-2.5 pr-12 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarPassword(!mostrarPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {mostrarPassword ? "Ocultar" : "Ver"}
                  </button>
                </div>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                  Confirmar contraseña
                </label>
                <input
                  type={mostrarPassword ? "text" : "password"}
                  placeholder="Repite la contraseña"
                  value={confirmarPassword}
                  onChange={(e) => setConfirmarPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer"
              >
                Actualizar contraseña →
              </button>

              <div className="text-center mt-4">
                <button
                  type="button"
                  onClick={() => setPaso(1)}
                  className="text-xs font-medium text-[#2F80ED] hover:underline cursor-pointer"
                >
                  Reenviar código
                </button>
              </div>
            </form>
          )}

          {/* PASO 3: Completado */}
          {paso === 3 && (
            <div>
              <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Restablecimiento completado
              </div>

              <h2 className="text-2xl font-bold text-[#16324F] mb-2">
                ¡Contraseña actualizada!
              </h2>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                Tu contraseña se restableció correctamente. Ya puedes iniciar sesión con tu nueva contraseña.
              </p>

              <button
                type="button"
                onClick={() => navigate("/login")}
                className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer"
              >
                Ir a iniciar sesión →
              </button>
            </div>
          )}

          {/* Mensajes de estado */}
          {mensaje && (
            <div
              className={`mt-4 px-3.5 py-2.5 rounded-xl text-xs font-medium ${
                esError
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
              }`}
            >
              {mensaje}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecuperarPassword;