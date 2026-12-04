import { cx } from '../lib/classNames';
import type { Province } from '../types';

interface CoverageMapProps {
  provinces: Province[];
  coveredIds: number[];
  accountProvinceId: number | null;
}

export function CoverageMap({ provinces, coveredIds, accountProvinceId }: CoverageMapProps) {
  return (
    <figure className="flex flex-col gap-4">
      <div role="list" aria-label="Mapa simplificado das províncias de Angola" className="grid grid-cols-6 grid-rows-3 gap-1.5">
        {provinces.map((province) => {
          const covered = coveredIds.includes(province.id);
          const isAccount = province.id === accountProvinceId;
          const status = covered ? 'coberta' : 'sem cobertura';

          return (
            <div
              key={province.id}
              role="listitem"
              tabIndex={0}
              aria-label={`${province.name}: ${status}${isAccount ? ', província da sua conta' : ''}`}
              style={{ gridRowStart: province.row, gridColumnStart: province.column }}
              className={cx(
                'group relative grid aspect-square place-items-center rounded-md border font-mono text-[10px] font-semibold sm:text-xs',
                covered ? 'province-covered' : 'province-idle',
                isAccount && 'province-account',
              )}
            >
              {province.code}
              <span
                aria-hidden="true"
                className="glass pointer-events-none absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 rounded-lg px-2 py-1 font-sans text-xs whitespace-nowrap text-text group-hover:block group-focus:block"
              >
                {province.name}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="province-covered size-3 rounded-sm border" />
          Coberta
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="province-idle size-3 rounded-sm border" />
          Sem cobertura
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="province-idle province-account size-3 rounded-sm border" />
          Província da sua conta
        </span>
      </figcaption>
    </figure>
  );
}
