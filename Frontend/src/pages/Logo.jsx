// Logo de PlayNoteMusic: ícono de piano + nombre (opcional)
export default function Logo({ size = 32, conNombre = true, claro = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
        <rect width="96" height="96" rx="24" fill="#2563EB" />
        {[15.5, 29, 42.5, 56, 69.5].map((x, i) => (
          <rect key={x} x={x} y="22" width="11" height="52" rx="3" fill={i === 2 ? '#FFB547' : '#fff'} />
        ))}
        {[23.75, 37.25, 64.25].map((x) => (
          <rect key={x} x={x} y="22" width="8" height="30" rx="2" fill="#0B1730" />
        ))}
      </svg>
      {conNombre && (
        <span className={`text-xl font-bold ${claro ? 'text-white' : 'text-ink'}`}>
          PlayNote<span className={claro ? 'text-sky' : 'text-primary'}>Music</span>
        </span>
      )}
    </span>
  )
}