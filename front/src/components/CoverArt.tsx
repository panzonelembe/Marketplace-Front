interface CoverArtProps {
  sector: string;
}

export function CoverArt({ sector }: CoverArtProps) {
  return (
    <div className="cover-art">
      <svg className="cover-art__svg" viewBox="0 0 160 100" aria-hidden="true" focusable="false">
        <ellipse cx="80" cy="50" rx="62" ry="22" className="cover-art__orbit" transform="rotate(-14 80 50)" />
        <circle cx="80" cy="50" r="18" className="cover-art__planet" />
        <rect x="128" y="20" width="8" height="5" className="cover-art__satellite" />
        <rect x="136" y="18" width="6" height="9" rx="1" className="cover-art__satellite" />
      </svg>
      <span className="cover-art__label">{sector}</span>
    </div>
  );
}
