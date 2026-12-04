import { SECTORS } from '../lib/sectors';
import type { SectorId } from '../types';

interface ProductCoverProps {
  sector: SectorId;
}

export function ProductCover({ sector }: ProductCoverProps) {
  const { color, icon: Icon, label } = SECTORS[sector];

  return (
    <div
      aria-hidden="true"
      className="relative isolate grid h-full w-full place-items-center overflow-hidden"
      style={{
        background: `radial-gradient(circle at 80% 15%, ${color}66, transparent 55%), linear-gradient(145deg, #14325c 0%, #060f20 100%)`,
      }}
    >
      <div className="cover-pattern absolute inset-0 opacity-60" />
      <Icon className="relative size-14 drop-shadow-[0_0_24px_rgb(0_0_0/0.4)]" style={{ color }} strokeWidth={1.4} />
      <span className="absolute bottom-3 left-4 font-mono text-[11px] tracking-widest text-cover/70 uppercase">{label}</span>
    </div>
  );
}
