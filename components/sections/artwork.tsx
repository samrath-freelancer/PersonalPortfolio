export function ProjectArtwork({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  const safeLabel = label.replace(/[<>&'"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    }
    return entities[character]
  })
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'><defs><linearGradient id='background' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#26372e'/><stop offset='1' stop-color='#101713'/></linearGradient><pattern id='grid' width='28' height='28' patternUnits='userSpaceOnUse'><path d='M28 0H0V28' fill='none' stroke='#d9f4d0' stroke-opacity='.08'/></pattern></defs><rect width='800' height='500' fill='url(#background)'/><rect width='800' height='500' fill='url(#grid)'/><circle cx='690' cy='120' r='150' fill='#b7ed83' fill-opacity='.12'/><rect x='72' y='78' width='656' height='344' rx='22' fill='#111915' stroke='#d9f4d0' stroke-opacity='.18'/><circle cx='104' cy='108' r='5' fill='#b7ed83'/><circle cx='122' cy='108' r='5' fill='#d9f4d0' fill-opacity='.35'/><circle cx='140' cy='108' r='5' fill='#d9f4d0' fill-opacity='.2'/><path d='M72 138H728' stroke='#d9f4d0' stroke-opacity='.12'/><rect x='104' y='174' width='176' height='212' rx='14' fill='#b7ed83' fill-opacity='.1'/><rect x='128' y='198' width='72' height='8' rx='4' fill='#b7ed83' fill-opacity='.8'/><rect x='128' y='220' width='120' height='6' rx='3' fill='#d9f4d0' fill-opacity='.28'/><rect x='128' y='244' width='128' height='112' rx='10' fill='#d9f4d0' fill-opacity='.08'/><rect x='312' y='178' width='350' height='14' rx='7' fill='#d9f4d0' fill-opacity='.72'/><rect x='312' y='210' width='292' height='8' rx='4' fill='#d9f4d0' fill-opacity='.24'/><rect x='312' y='242' width='326' height='8' rx='4' fill='#d9f4d0' fill-opacity='.18'/><rect x='312' y='282' width='158' height='92' rx='12' fill='#b7ed83' fill-opacity='.12'/><rect x='486' y='282' width='158' height='92' rx='12' fill='#d9f4d0' fill-opacity='.08'/><text x='104' y='458' fill='#edf2eb' font-family='Arial,sans-serif' font-size='19' font-weight='600'>${safeLabel}</text><text x='696' y='458' text-anchor='end' fill='#b7ed83' font-family='monospace' font-size='12' letter-spacing='2'>DESIGN / BUILD</text></svg>`
  return (
    <img
      src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
      alt={`${label} — interface concept artwork`}
      className={className}
      decoding="async"
    />
  )
}

export function MonogramArt({ className }: { className?: string }) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><defs><linearGradient id='avatar' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#26372e'/><stop offset='1' stop-color='#101713'/></linearGradient></defs><rect width='400' height='400' rx='48' fill='url(#avatar)'/><circle cx='200' cy='200' r='132' fill='#b7ed83' fill-opacity='.08' stroke='#b7ed83' stroke-opacity='.6' stroke-width='2'/><text x='200' y='224' dominant-baseline='middle' text-anchor='middle' fill='#b7ed83' font-family='Arial,sans-serif' font-size='90' font-weight='700' letter-spacing='-8'>SK</text><text x='200' y='310' dominant-baseline='middle' text-anchor='middle' fill='#edf2eb' font-family='monospace' font-size='15' letter-spacing='3'>SANTHOSH K.</text></svg>`
  return (
    <img
      src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
      alt="Santhosh K monogram"
      className={className}
      decoding="async"
    />
  )
}
