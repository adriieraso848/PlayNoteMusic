import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";

function RecuperarPassword() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [idRecuperacion, setIdRecuperacion] = useState("");
  const [token, setToken] = useState("");
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [confirmarPassword, setConfirmarPassword] = useState("");
  const [pasoNuevaClave, setPasoNuevaClave] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);

  useEffect(() => {
    const parametros = new URLSearchParams(window.location.search);
    const idUrl = parametros.get("idRecuperacion");
    const tokenUrl = parametros.get("token");

    if (idUrl && tokenUrl) {
      setIdRecuperacion(idUrl);
      setToken(tokenUrl);
      setPasoNuevaClave(true);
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
      setMensaje("Solicitud creada. Ahora ingresa tu nueva contraseña.");
      setPasoNuevaClave(true);
    } else {
      setEsError(true);
      setMensaje(datos.mensaje || "No se pudo crear la solicitud.");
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
        nuevaPassword: nuevaPassword,
      }),
    });

    const datos = await respuesta.json();

    if (respuesta.ok) {
      setMensaje("Contraseña restablecida correctamente.");
      navigate("/login");
    } else {
      setEsError(true);
      setMensaje(datos.mensaje || "No se pudo restablecer la contraseña.");
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#EEF5FC",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Círculo decorativo superior derecho */}
      <div
        style={{
          position: "absolute",
          top: "-110px",
          right: "20%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          backgroundColor: "#DCEEFF",
          opacity: 0.7,
          pointerEvents: "none",
        }}
      />

      {/* Círculo decorativo inferior izquierdo */}
      <div
        style={{
          position: "absolute",
          bottom: "-140px",
          left: "10%",
          width: "390px",
          height: "390px",
          borderRadius: "50%",
          backgroundColor: "#DCEEFF",
          opacity: 0.7,
          pointerEvents: "none",
        }}
      />

      {/* Logo superior izquierdo */}
      <Container className="pt-4" style={{ position: "relative", zIndex: 1 }}>
        <Link
          to="/"
          className="text-decoration-none d-inline-flex align-items-center gap-2"
        >
          <span style={{ color: "#2F80ED", fontSize: "22px" }}>♫</span>
          <span className="fw-bold fs-5" style={{ color: "#16324F" }}>
            PlayNote<span style={{ color: "#2F80ED" }}>Music</span>
          </span>
        </Link>
      </Container>

      {/* Contenido central de dos columnas */}
      <Container
        className="my-auto py-5"
        style={{ position: "relative", zIndex: 1 }}
      >
        <Row className="align-items-center justify-content-between g-5">
          <Col md={6} lg={5}>
            {!pasoNuevaClave ? (
              <>
                <h1
                  className="fw-bold mb-3"
                  style={{
                    color: "#16324F",
                    fontSize: "2.7rem",
                    lineHeight: 1.15,
                  }}
                >
                  ¿Olvidaste tu{" "}
                  <span style={{ color: "#2F80ED" }}>contraseña?</span>
                </h1>
                <p
                  className="mb-3"
                  style={{
                    color: "#4A607A",
                    fontSize: "1.05rem",
                    maxWidth: "360px",
                  }}
                >
                  No te preocupes, te ayudamos a recuperarla.
                </p>
                {/* Detalle barrita amarilla */}
                <div
                  style={{
                    width: "44px",
                    height: "4px",
                    backgroundColor: "#F5A623",
                    borderRadius: "999px",
                  }}
                />
              </>
            ) : (
              <>
                <h1
                  className="fw-bold mb-3"
                  style={{
                    color: "#16324F",
                    fontSize: "2.7rem",
                    lineHeight: 1.15,
                  }}
                >
                  Crea tu nueva{" "}
                  <span style={{ color: "#2F80ED" }}>contraseña.</span>
                </h1>
                <p
                  className="mb-3"
                  style={{
                    color: "#4A607A",
                    fontSize: "1.05rem",
                    maxWidth: "360px",
                  }}
                >
                  Mantén tu cuenta segura.
                </p>
                {/* Detalle barrita amarilla */}
                <div
                  style={{
                    width: "44px",
                    height: "4px",
                    backgroundColor: "#F5A623",
                    borderRadius: "999px",
                  }}
                />
              </>
            )}
          </Col>

          <Col md={6} lg={5}>
            <Card
              className="border-0 rounded-4 p-3"
              style={{ boxShadow: "0 12px 32px rgba(22, 50, 79, 0.08)" }}
            >
              <Card.Body className="p-3">
                {!pasoNuevaClave ? (
                  <Form onSubmit={handleEnviarEnlace}>
                    <h4 className="fw-bold mb-1" style={{ color: "#16324F" }}>
                      Recuperar contraseña
                    </h4>
                    <p className="text-muted small mb-4">
                      Te enviaremos un enlace a tu correo.
                    </p>

                    <Form.Group className="mb-4">
                      <Form.Label
                        className="small fw-semibold"
                        style={{ color: "#16324F" }}
                      >
                        Correo electrónico
                      </Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="tu@correo.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required
                        style={{
                          backgroundColor: "#F3F6FA",
                          borderColor: "#E2E8F0",
                          padding: "10px 14px",
                          borderRadius: "10px",
                        }}
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      className="w-100 fw-semibold py-2"
                      style={{
                        backgroundColor: "#2F80ED",
                        borderColor: "#2F80ED",
                        borderRadius: "10px",
                      }}
                    >
                      Enviar enlace →
                    </Button>

                    <div className="text-center mt-3">
                      <Button
                        variant="link"
                        className="text-decoration-none small fw-medium p-0"
                        style={{ color: "#2F80ED" }}
                        onClick={() => navigate("/login")}
                      >
                        ← Volver al inicio
                      </Button>
                    </div>
                  </Form>
                ) : (
                  <Form onSubmit={handleGuardarPassword}>
                    <h4 className="fw-bold mb-1" style={{ color: "#16324F" }}>
                      Nueva contraseña
                    </h4>
                    <p className="text-muted small mb-4">
                      Ingresa y confirma tu nueva contraseña.
                    </p>

                    <Form.Group className="mb-3">
                      <Form.Label
                        className="small fw-semibold"
                        style={{ color: "#16324F" }}
                      >
                        Nueva contraseña
                      </Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Mínimo 8 caracteres"
                        value={nuevaPassword}
                        onChange={(e) => setNuevaPassword(e.target.value)}
                        required
                        style={{
                          backgroundColor: "#F3F6FA",
                          borderColor: "#E2E8F0",
                          padding: "10px 14px",
                          borderRadius: "10px",
                        }}
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label
                        className="small fw-semibold"
                        style={{ color: "#16324F" }}
                      >
                        Confirmar contraseña
                      </Form.Label>
                      <Form.Control
                        type="password"
                        placeholder="Repite la contraseña"
                        value={confirmarPassword}
                        onChange={(e) => setConfirmarPassword(e.target.value)}
                        required
                        style={{
                          backgroundColor: "#F3F6FA",
                          borderColor: "#E2E8F0",
                          padding: "10px 14px",
                          borderRadius: "10px",
                        }}
                      />
                    </Form.Group>

                    {/* Píldora verde suave de requisitos */}
                    <div
                      className="mb-4 px-3 py-2 rounded-3"
                      style={{
                        backgroundColor: "#EBF9F1",
                        color: "#1E8E5A",
                        fontSize: "12px",
                        fontWeight: "500",
                      }}
                    >
                      ✓ Mínimo 8 caracteres · 1 mayúscula · 1 número
                    </div>

                    <Button
                      type="submit"
                      className="w-100 fw-semibold py-2"
                      style={{
                        backgroundColor: "#2F80ED",
                        borderColor: "#2F80ED",
                        borderRadius: "10px",
                      }}
                    >
                      Guardar contraseña →
                    </Button>
                  </Form>
                )}

                {mensaje && (
                  <Alert
                    variant={esError ? "danger" : "success"}
                    className="mt-3 mb-0 py-2 small"
                  >
                    {mensaje}
                  </Alert>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default RecuperarPassword;