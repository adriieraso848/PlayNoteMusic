import Swal from "sweetalert2";
import "./CargaTrompeta.css";

const EMOJIS = ["🎵", "🎶", "🎼", "🎧", "🎸", "🎹", "🎷", "🥁", "🎻"]; // los 9 emojis
const ALTURAS = [-50, -20, 10]; // hacia dónde vuela cada uno

const notas = EMOJIS.map((emoji, i) =>
    `<span class="trompeta-nota" style="animation-delay: ${i * 0.18}s; --y: ${ALTURAS[i % 3]}px">${emoji}</span>`
).join("");

const trompeta = `
    <svg class="trompeta" viewBox="0 0 150 80" fill="#ffc83d">
        <rect x="40" y="42" width="50" height="22" rx="11" fill="none" stroke="#ffc83d" stroke-width="7" />
        <rect x="12" y="34" width="100" height="10" rx="5" />
        <rect x="3" y="30" width="10" height="18" rx="4" />
        <path d="M100 34 Q128 32 146 10 L146 68 Q128 46 100 44 Z" />
        <rect x="48" y="18" width="8" height="18" />
        <rect x="46" y="14" width="12" height="6" rx="3" />
        <rect x="62" y="18" width="8" height="18" />
        <rect x="60" y="14" width="12" height="6" rx="3" />
        <rect x="76" y="18" width="8" height="18" />
        <rect x="74" y="14" width="12" height="6" rx="3" />
    </svg>`;

export default function mostrarTrompeta() {
    return Swal.fire({
        title: "¡Bienvenido!",
        html: `<div class="trompeta-escena">${trompeta}${notas}</div><p>Inicio de sesión exitoso.</p>`,
        width: 360,
        showConfirmButton: false,
        allowOutsideClick: false,
        allowEscapeKey: false,
        timer: 2000 // 2 segundos
    });
}