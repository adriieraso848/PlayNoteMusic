import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Perfil() {
  const token = localStorage.getItem("token");
  const idUsuario = Number(localStorage.getItem("idUsuario"));

  const [perfil, setPerfil] = useState(null);
  const [telefono, setTelefono] = useState("");
  const [foto, setFoto] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);

  const cabeceras = {
    "Content-Type": "application/json",
    Authorization: "Bearer " + token,
  };

  useEffect(() => {
    if (token) {
      cargarPerfil()
    }
  }, [])

  async function cargarPerfil() {
    const respuesta = await fetch("http://localhost:3000/api/perfiles", {
      headers: cabeceras,
    })
    const datos = await respuesta.json();
    if (datos.respuesta) {
      const miPerfil = datos.respuesta.find((p) => p.idUsuario === idUsuario);
      setPerfil(miPerfil || null);
      if (miPerfil) {
        setTelefono(miPerfil.telefono || "")
        setFoto(miPerfil.foto || "")
        setDescripcion(miPerfil.descripcion || "")
      }
    }
  }
  async function guardarPerfil(e) {
    e.preventDefault()
    setMensaje("")
    setEsError(false)

    let url = "http://localhost:3000/api/perfiles"
    let metodo = "POST"
    if (perfil) {
      url = url + "/" + perfil.idPerfil
      metodo = "PUT"
    }
    const respuesta = await fetch(url, {
      method: metodo,
      headers: cabeceras,
      body: JSON.stringify({ telefono, foto, descripcion }),
    })
    const datos = await respuesta.json()
    if (datos.respuesta) {
      setMensaje(datos.mensaje)
      cargarPerfil()
    } else {
      setEsError(true)
      setMensaje(datos.mensaje || "No se pudo guardar el perfil.")
    }
  }
  async function eliminarPerfil() {
    if (!window.confirm("¿Seguro que deseas eliminar tu perfil?")) {
      return
    }
    setMensaje("")
    setEsError(false)
    const respuesta = await fetch("http://localhost:3000/api/perfiles/" + perfil.idPerfil, {
      method: "DELETE",
      headers: cabeceras,
    })
    const datos = await respuesta.json()
    if (datos.mensaje === "Perfil eliminado correctamente") {
      setMensaje(datos.mensaje)
      setPerfil(null)
      setTelefono("")
      setFoto("")
      setDescripcion("")
    } else {
      setEsError(true)
      setMensaje(datos.mensaje || "No se pudo eliminar el perfil.")
    }
  }
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F8FB]">
        <p className="text-sm text-slate-500">Debes{" "}
          <Link to="/login" className="text-[#2F80ED] font-semibold">
            iniciar sesión
          </Link>{" "}
          para ver tu perfil.
        </p>
      </div>
    )
  }
  return (
    <div className="min-h-screen w-full bg-[#F6F8FB] grid grid-cols-1 lg:grid-cols-2 p-4 md:p-6 gap-6">
      <div className="bg-[#0F2742] text-white rounded-3xl overflow-hidden flex flex-col justify-between min-h-[480px]">
        <div className="p-8 md:p-12">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="text-4xl leading-none text-[#7B74FF] font-bold">♫</span>
            <span className="text-2xl font-bold tracking-tight">
              PlayNote<span className="text-[#2F80ED]">Music</span>
            </span>
          </Link>
          <div className="w-9 h-1 bg-[#6C63FF] rounded-full mt-12 mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            {perfil ? "Tu" : "Completa tu"} <br />
            <span className="text-[#2F80ED]">perfil.</span>
          </h1>
          <p className="text-slate-300 text-base max-w-md">
            Cuéntanos un poco más de ti.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-100 p-7 md:p-9">
          <h2 className="text-2xl font-bold text-[#16324F] mb-2">
            {perfil ? "Editar perfil" : "Crear perfil"}
          </h2>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            Tus datos de contacto y una breve descripción.
          </p>
          {foto && (
            <img src={foto} alt="Foto de perfil" className="w-20 h-20 rounded-full object-cover mx-auto mb-5"/>
          )}
          <form onSubmit={guardarPerfil}>
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                Teléfono
              </label>
              <input type="text" placeholder="3001234567" value={telefono} onChange={(e) => setTelefono(e.target.value)}  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
            </div>
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                Ruta de la foto
              </label>
              <input type="text" placeholder="/img/foto.jpg" value={foto} onChange={(e) => setFoto(e.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
            </div>
            <div className="mb-6">
              <label className="block text-xs font-semibold text-[#16324F] mb-1.5">
                Descripción
              </label>
              <textarea rows="3" placeholder="Cuéntanos sobre ti" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-[#2F80ED]"/>
            </div>
            <button type="submit" className="w-full py-3 px-4 bg-[#2F80ED] hover:bg-[#1E6CD6] text-white text-sm font-semibold rounded-xl transition cursor-pointer">
                {perfil ? "Guardar cambios →" : "Crear perfil →"}
            </button>
          </form>
          {perfil && (
            <div className="text-center mt-5">
              <button type="button" onClick={eliminarPerfil} className="text-xs font-medium text-red-600 hover:underline cursor-pointer">
                 Eliminar mi perfil
              </button>
            </div>
          )}
          {mensaje && (
            <div
              className={`mt-4 px-3.5 py-2.5 rounded-xl text-xs font-medium ${
                esError
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"}`}>
                {mensaje}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default Perfil;