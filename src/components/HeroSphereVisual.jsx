import { useId, useRef } from 'react';
import './HeroSphereVisual.css';

/**
 * HeroSphereVisual
 * Interactive, animated 3D-style SVG + CSS orbital sphere component
 * built for both the Hero section and the Closing CTA band.
 */
export function HeroSphereVisual({
  variant = 'hero',
  topLabel = 'BUZZ = ATTENTION',
  bottomLabel = 'HYD · GLOBAL',
  className = '',
}) {
  const containerRef = useRef(null);
  const uid = useId().replace(/:/g, '');

  const handlePointerMove = (event) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const tiltX = ((relX - 0.5) * 16).toFixed(2);
    const tiltY = ((0.5 - relY) * 16).toFixed(2);

    el.style.setProperty('--tilt-x', `${tiltX}deg`);
    el.style.setProperty('--tilt-y', `${tiltY}deg`);
    el.style.setProperty('--glow-x', `${(relX * 100).toFixed(1)}%`);
    el.style.setProperty('--glow-y', `${(relY * 100).toFixed(1)}%`);
  };

  const handlePointerLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glow-x', '50%');
    el.style.setProperty('--glow-y', '42%');
  };

  const sphereGradId = `sphere-body-${uid}`;
  const specularGradId = `sphere-spec-${uid}`;
  const rimGradId = `sphere-rim-${uid}`;
  const clipId = `sphere-clip-${uid}`;

  return (
    <div
      ref={containerRef}
      className={`hero-sphere hero-sphere--${variant} ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <div className="hero-sphere__stage">
        <div className="hero-sphere__aura" />

        <div className="hero-sphere__ring hero-sphere__ring--outer">
          <span className="hero-sphere__satellite" />
          <span className="hero-sphere__satellite hero-sphere__satellite--blue" />
        </div>

        <div className="hero-sphere__ring hero-sphere__ring--tilted" />
        <div className="hero-sphere__ring hero-sphere__ring--inner" />

        <svg
          className="hero-sphere__svg"
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Volumetric 3D Orange Shading */}
            <radialGradient
              id={sphereGradId}
              cx="34%"
              cy="28%"
              r="72%"
              fx="28%"
              fy="24%"
            >
              <stop offset="0%" stopColor="#FFD4C1" />
              <stop offset="22%" stopColor="#FF8A3D" />
              <stop offset="58%" stopColor="#FF6A00" />
              <stop offset="86%" stopColor="#CC5200" />
              <stop offset="100%" stopColor="#1C1C1C" />
            </radialGradient>

            {/* Top-left glossy specular highlight */}
            <radialGradient id={specularGradId} cx="30%" cy="24%" r="36%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#FFD4C1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Cool subtle rim light */}
            <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFD4C1" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#FF6A00" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.45" />
            </linearGradient>

            <clipPath id={clipId}>
              <circle cx="160" cy="160" r="126" />
            </clipPath>
          </defs>

          {/* Main 3D Sphere */}
          <circle cx="160" cy="160" r="126" fill={`url(#${sphereGradId})`} />

          {/* Clipped 3D Meridians & Latitude Grid */}
          <g clipPath={`url(#${clipId})`} className="hero-sphere__meridians">
            {/* Latitude Arcs */}
            <ellipse
              cx="160"
              cy="160"
              rx="126"
              ry="42"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <ellipse
              cx="160"
              cy="112"
              rx="114"
              ry="28"
              stroke="#FFFFFF"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <ellipse
              cx="160"
              cy="208"
              rx="114"
              ry="28"
              stroke="#111111"
              strokeOpacity="0.2"
              strokeWidth="1"
            />

            {/* Longitude Meridians */}
            <ellipse
              cx="160"
              cy="160"
              rx="52"
              ry="126"
              stroke="#FFFFFF"
              strokeOpacity="0.22"
              strokeWidth="1.2"
            />
            <ellipse
              cx="160"
              cy="160"
              rx="96"
              ry="126"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <line
              x1="160"
              y1="34"
              x2="160"
              y2="286"
              stroke="#FFFFFF"
              strokeOpacity="0.18"
              strokeWidth="1"
            />

            {/* Subtle Orbital Equator Accent */}
            <path
              d="M 28 178 C 90 218, 230 218, 292 142"
              stroke="#FFD4C1"
              strokeOpacity="0.55"
              strokeWidth="1.75"
              strokeDasharray="4 6"
            />
          </g>

          {/* Specular Highlight */}
          <circle cx="160" cy="160" r="126" fill={`url(#${specularGradId})`} />

          {/* Crisp Rim Stroke */}
          <circle
            cx="160"
            cy="160"
            r="125.25"
            stroke={`url(#${rimGradId})`}
            strokeWidth="1.5"
          />

          {/* Center Signal Core */}
          <circle cx="196" cy="126" r="5" fill="#FFFFFF" fillOpacity="0.9" />
          <circle
            cx="196"
            cy="126"
            r="11"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        </svg>

        <div className="hero-sphere__badge hero-sphere__badge--top">
          <span className="hero-sphere__badge-dot" />
          <span>{topLabel}</span>
        </div>

        <div className="hero-sphere__badge hero-sphere__badge--bottom">
          <span className="hero-sphere__badge-dot" />
          <span>{bottomLabel}</span>
        </div>
      </div>
    </div>
  );
}
