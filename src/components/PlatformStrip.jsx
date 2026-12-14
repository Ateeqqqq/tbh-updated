import { PLATFORM_MARKS } from '../data/agencyData';
import './PlatformStrip.css';

export function PlatformStrip() {
  return (
    <section
      className="platform-strip"
      aria-label="Core Platforms and Ecosystems"
    >
      <div className="container platform-strip__inner">
        <span className="platform-strip__label">
          Built &amp; Scaled Across Platforms
        </span>

        <div className="platform-strip__marks">
          {PLATFORM_MARKS.map((item) => (
            <span key={item.id} className="platform-mark">
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
