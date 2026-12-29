import {useState} from 'react';
import {BRAND} from '../data/siteContent';

interface LogoEmblemProps {
  sizeClass?: string;
  ringClass?: string;
  alt?: string;
}

export function LogoEmblem({
  sizeClass = 'w-11 h-11',
  ringClass = 'ring-1 ring-rose-200',
  alt = 'Logo MJ Tu Contadora Online',
}: LogoEmblemProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`${sizeClass} ${ringClass} rounded-full overflow-hidden bg-white shrink-0 relative flex items-center justify-center`}
    >
      {failed ? (
        <span className="font-display italic font-semibold text-forest-800 text-lg select-none">
          mj.
        </span>
      ) : (
        <img
          src={BRAND.logoSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover scale-[1.03] select-none"
        />
      )}
    </div>
  );
}
