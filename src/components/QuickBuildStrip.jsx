import { useRef, useState } from 'react';
import { DISCOVERY_FLOW_CONFIG } from '../data/agencyData';
import { Link } from '../router/Router';
import {
  trackFormStart,
  trackGenerateLead,
  trackWhatsAppClick,
} from '../utils/analytics';
import { ArrowUpRightIcon } from './Icons';
import './QuickBuildStrip.css';

/**
 * Compact auto-advancing interactive prompt widget used in Hero and ClosingCTA.
 * Zero <form> tags: clicking an option immediately advances to the next step
 * (Build -> Goal -> Timeline -> WhatsApp number capture).
 */
export function QuickBuildStrip({ surface = 'light', className = '' }) {
  const [step, setStep] = useState(1);
  const [buildId, setBuildId] = useState(null);
  const [goal, setGoal] = useState('');
  const [timeline, setTimeline] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const hasTrackedStart = useRef(false);

  const ensureFormStart = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackFormStart('quick_build_strip');
    }
  };

  const activeBuild = DISCOVERY_FLOW_CONFIG.buildOptions.find(
    (opt) => opt.id === buildId
  );
  const goals =
    DISCOVERY_FLOW_CONFIG.goalOptionsByBuild[buildId || 'not-sure'] || [];

  const reset = () => {
    setStep(1);
    setBuildId(null);
    setGoal('');
    setTimeline('');
    setPhone('');
    setError('');
  };

  const handleOpenWhatsApp = () => {
    if (!phone.trim()) {
      setError('Enter your WhatsApp or phone number to send.');
      return;
    }
    setError('');
    trackGenerateLead('quick_build_strip', 'whatsapp');
    trackWhatsAppClick('quick_build_strip');
    const text = [
      'Hi The Buzz Media Team,',
      `Build: ${activeBuild ? activeBuild.title : 'General'}`,
      `Goal: ${goal || 'Consultation'}`,
      `Timeline: ${timeline || 'Flexible'}`,
      `WhatsApp / Phone: ${phone.trim()}`,
    ].join('\n');
    window.open(
      `https://wa.me/919703012914?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div
      className={`quick-build ${
        surface === 'dark' ? 'quick-build--dark' : ''
      } ${className}`.trim()}
      aria-live="polite"
    >
      <div className="quick-build__header">
        <span className="quick-build__prompt">
          {step === 1 && 'What do you want to build?'}
          {step === 2 &&
            `Step 2/4 · Top goal for ${activeBuild?.shortLabel}?`}
          {step === 3 && 'Step 3/4 · How fast are you looking to launch?'}
          {step === 4 &&
            `Step 4/4 · Drop your WhatsApp number for ${activeBuild?.shortLabel}`}
        </span>

        <div className="quick-build__actions-mini">
          <span className="quick-build__hint">
            {step === 1 ? 'Step 1/4 · Tap to start' : `${activeBuild?.shortLabel}`}
          </span>
          {step > 1 && (
            <>
              <button
                type="button"
                className="quick-build__reset"
                onClick={() => {
                  setError('');
                  setStep((s) => Math.max(1, s - 1));
                }}
              >
                ← Back
              </button>
              <button
                type="button"
                className="quick-build__reset"
                onClick={reset}
              >
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      {step === 1 && (
        <div className="quick-build__chips">
          {DISCOVERY_FLOW_CONFIG.buildOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="quick-build__chip"
              onClick={() => {
                ensureFormStart();
                setBuildId(opt.id);
                setStep(2);
              }}
            >
              <span>{opt.shortLabel}</span>
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="quick-build__chips">
          {goals.map((g) => (
            <button
              key={g}
              type="button"
              className="quick-build__chip"
              onClick={() => {
                setGoal(g);
                setStep(3);
              }}
            >
              <span>{g}</span>
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      )}

      {step === 3 && (
        <div className="quick-build__chips">
          {DISCOVERY_FLOW_CONFIG.timelineOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              className="quick-build__chip"
              onClick={() => {
                setTimeline(item.label);
                setStep(4);
              }}
            >
              <span>{item.label}</span>
              <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
      )}

      {step === 4 && (
        <>
          <div className="quick-build__inline-finish">
            <input
              type="tel"
              className="quick-build__input"
              placeholder="Your WhatsApp number (e.g. +91 97030 12914)"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error) setError('');
              }}
              aria-label="WhatsApp or phone number"
            />
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={handleOpenWhatsApp}
            >
              <span>Send on WhatsApp</span>
              <ArrowUpRightIcon size={15} />
            </button>
            <Link
              to={`/contact?build=${buildId}`}
              className="quick-build__chip"
            >
              <span>Full Brief</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {error && (
            <div className="quick-build__error" role="alert">
              {error}
            </div>
          )}
        </>
      )}
    </div>
  );
}
