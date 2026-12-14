import { useEffect, useRef, useState } from 'react';
import { AGENCY_PROFILE, DISCOVERY_FLOW_CONFIG } from '../data/agencyData';
import { useLocation } from '../router/Router';
import {
  trackEmailClick,
  trackFormStart,
  trackGenerateLead,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { ArrowUpRightIcon } from './Icons';
import './ProjectDiscoveryFlow.css';

const TOTAL_STEPS = 5;

function resolveInitialBuild(search) {
  const params = new URLSearchParams(search);
  const buildParam = params.get('build');
  if (
    buildParam &&
    DISCOVERY_FLOW_CONFIG.buildOptions.some((opt) => opt.id === buildParam)
  ) {
    return buildParam;
  }

  const serviceParam = params.get('service');
  if (serviceParam && DISCOVERY_FLOW_CONFIG.serviceToBuildMap[serviceParam]) {
    return DISCOVERY_FLOW_CONFIG.serviceToBuildMap[serviceParam];
  }

  return null;
}

export function ProjectDiscoveryFlow() {
  const location = useLocation();

  const [step, setStep] = useState(() =>
    resolveInitialBuild(location.search) ? 2 : 1
  );
  const [selectedBuildId, setSelectedBuildId] = useState(() =>
    resolveInitialBuild(location.search)
  );
  const [selectedGoal, setSelectedGoal] = useState('');
  const [selectedTimeline, setSelectedTimeline] = useState('');
  const [selectedAddon, setSelectedAddon] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [error, setError] = useState('');
  const [sentVia, setSentVia] = useState(null);
  const hasTrackedStart = useRef(false);

  const ensureFormStart = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      trackFormStart('project_discovery_flow');
    }
  };

  useEffect(() => {
    const incomingBuild = resolveInitialBuild(location.search);
    if (incomingBuild) {
      setSelectedBuildId(incomingBuild);
      setSelectedGoal('');
      setSelectedTimeline('');
      setSelectedAddon('');
      setStep(2);
      setSentVia(null);
      setError('');
    }
  }, [location.search]);

  const activeBuild =
    DISCOVERY_FLOW_CONFIG.buildOptions.find(
      (opt) => opt.id === selectedBuildId
    ) || null;

  const goalChoices =
    DISCOVERY_FLOW_CONFIG.goalOptionsByBuild[selectedBuildId || 'not-sure'] ||
    DISCOVERY_FLOW_CONFIG.goalOptionsByBuild['not-sure'];

  const handleSelectBuild = (buildId) => {
    ensureFormStart();
    setSelectedBuildId(buildId);
    setSelectedGoal('');
    setSentVia(null);
    setError('');
    setStep(2);
  };

  const handleSelectGoal = (goal) => {
    ensureFormStart();
    setSelectedGoal(goal);
    setStep(3);
  };

  const handleSelectTimeline = (timelineLabel) => {
    ensureFormStart();
    setSelectedTimeline(timelineLabel);
    setStep(4);
  };

  const handleSelectAddon = (addonLabel) => {
    ensureFormStart();
    setSelectedAddon(addonLabel);
    setStep(5);
  };

  const handleStartOver = () => {
    setStep(1);
    setSelectedBuildId(null);
    setSelectedGoal('');
    setSelectedTimeline('');
    setSelectedAddon('');
    setWhatsappNumber('');
    setError('');
    setSentVia(null);
  };

  const buildBriefSummary = () =>
    [
      `Hi The Buzz Media Team,`,
      ``,
      `1. Build Focus: ${activeBuild ? activeBuild.title : 'Not specified'}`,
      `2. Primary Goal: ${selectedGoal || 'Not specified'}`,
      `3. Timeline: ${selectedTimeline || 'Flexible'}`,
      `4. Add-On Booster: ${selectedAddon || 'Core Build Only'}`,
      `5. WhatsApp / Phone: ${whatsappNumber.trim()}`,
    ].join('\n');

  const handleSend = (channel) => {
    if (!whatsappNumber.trim()) {
      setError('Enter your WhatsApp or phone number so we can reply right away.');
      return;
    }
    setError('');
    const brief = buildBriefSummary();

    if (channel === 'whatsapp') {
      trackGenerateLead('project_discovery_flow', 'whatsapp');
      trackWhatsAppClick('contact_discovery_flow');
      const waUrl = `https://wa.me/919703012914?text=${encodeURIComponent(
        brief
      )}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setSentVia('WhatsApp');
      return;
    }

    trackGenerateLead('project_discovery_flow', 'email');
    trackEmailClick('contact_discovery_flow');
    const subject = encodeURIComponent(
      `Consultation Brief — ${activeBuild ? activeBuild.shortLabel : 'New Project'}`
    );
    window.location.href = `mailto:${AGENCY_PROFILE.contact.email}?subject=${subject}&body=${encodeURIComponent(
      brief
    )}`;
    setSentVia('Email');
  };

  const progressPercent = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="discovery-flow" aria-live="polite">
      <div className="discovery-flow__top">
        <span className="discovery-flow__step-meta">
          Step {step} of {TOTAL_STEPS} · Auto-Advancing Brief
        </span>

        <div className="discovery-flow__top-actions">
          {step > 1 && (
            <button
              type="button"
              className="discovery-flow__ghost-btn"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              ← Back
            </button>
          )}
          {(selectedBuildId || step > 1) && (
            <button
              type="button"
              className="discovery-flow__ghost-btn"
              onClick={handleStartOver}
            >
              Start Over
            </button>
          )}
        </div>
      </div>

      <div
        className="discovery-progress"
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="discovery-progress__bar"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {(activeBuild || selectedGoal || selectedTimeline || selectedAddon) && (
        <div className="discovery-pills" aria-label="Your current selections">
          {activeBuild && (
            <button
              type="button"
              className="discovery-pill"
              onClick={() => setStep(1)}
              title="Edit Step 1"
            >
              <span className="discovery-pill__k">Build:</span>
              <span>{activeBuild.shortLabel}</span>
            </button>
          )}
          {selectedGoal && (
            <button
              type="button"
              className="discovery-pill"
              onClick={() => setStep(2)}
              title="Edit Step 2"
            >
              <span className="discovery-pill__k">Goal:</span>
              <span>{selectedGoal}</span>
            </button>
          )}
          {selectedTimeline && (
            <button
              type="button"
              className="discovery-pill"
              onClick={() => setStep(3)}
              title="Edit Step 3"
            >
              <span className="discovery-pill__k">Timeline:</span>
              <span>{selectedTimeline}</span>
            </button>
          )}
          {selectedAddon && (
            <button
              type="button"
              className="discovery-pill"
              onClick={() => setStep(4)}
              title="Edit Step 4"
            >
              <span className="discovery-pill__k">Stack:</span>
              <span>{selectedAddon}</span>
            </button>
          )}
        </div>
      )}

      {/* STEP 1 */}
      {step === 1 && (
        <div key="step-1" className="discovery-stage">
          <h2 className="discovery-stage__heading">What do you want to build?</h2>
          <p className="discovery-stage__sub">
            Tap any option—it automatically jumps to your next question.
          </p>

          <div className="discovery-options-grid">
            {DISCOVERY_FLOW_CONFIG.buildOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`discovery-option-card ${
                  selectedBuildId === opt.id
                    ? 'discovery-option-card--selected'
                    : ''
                }`}
                onClick={() => handleSelectBuild(opt.id)}
              >
                <div className="discovery-option-card__top">
                  <span className="discovery-option-card__tag">{opt.tag}</span>
                  <span className="discovery-option-card__arrow">→</span>
                </div>
                <span className="discovery-option-card__title">{opt.title}</span>
                <span className="discovery-option-card__sub">{opt.subtitle}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div key="step-2" className="discovery-stage">
          <h2 className="discovery-stage__heading">
            What matters most for your{' '}
            <span className="serif-accent">
              {activeBuild ? activeBuild.shortLabel : 'project'}
            </span>
            ?
          </h2>
          <p className="discovery-stage__sub">
            Click your top priority to advance automatically.
          </p>

          <div className="discovery-options-grid">
            {goalChoices.map((goal, idx) => (
              <button
                key={goal}
                type="button"
                className={`discovery-option-card ${
                  selectedGoal === goal ? 'discovery-option-card--selected' : ''
                }`}
                onClick={() => handleSelectGoal(goal)}
              >
                <div className="discovery-option-card__top">
                  <span className="discovery-option-card__tag">
                    GOAL 0{idx + 1}
                  </span>
                  <span className="discovery-option-card__arrow">→</span>
                </div>
                <span className="discovery-option-card__title">{goal}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div key="step-3" className="discovery-stage">
          <h2 className="discovery-stage__heading">
            How fast are you looking to launch?
          </h2>
          <p className="discovery-stage__sub">
            Tap a timeline to jump straight to add-ons.
          </p>

          <div className="discovery-options-grid">
            {DISCOVERY_FLOW_CONFIG.timelineOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`discovery-option-card ${
                  selectedTimeline === item.label
                    ? 'discovery-option-card--selected'
                    : ''
                }`}
                onClick={() => handleSelectTimeline(item.label)}
              >
                <div className="discovery-option-card__top">
                  <span className="discovery-option-card__tag">{item.note}</span>
                  <span className="discovery-option-card__arrow">→</span>
                </div>
                <span className="discovery-option-card__title">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 4 (Auto-Advances on Single Click) */}
      {step === 4 && (
        <div key="step-4" className="discovery-stage">
          <h2 className="discovery-stage__heading">
            Which growth booster helps most?
          </h2>
          <p className="discovery-stage__sub">
            Tap one to advance immediately to your final WhatsApp summary.
          </p>

          <div className="discovery-options-grid">
            {DISCOVERY_FLOW_CONFIG.addonOptions.map((addon, idx) => (
              <button
                key={addon.label}
                type="button"
                className={`discovery-option-card ${
                  selectedAddon === addon.label
                    ? 'discovery-option-card--selected'
                    : ''
                }`}
                onClick={() => handleSelectAddon(addon.label)}
              >
                <div className="discovery-option-card__top">
                  <span className="discovery-option-card__tag">
                    BOOSTER 0{idx + 1}
                  </span>
                  <span className="discovery-option-card__arrow">→</span>
                </div>
                <span className="discovery-option-card__title">
                  {addon.label}
                </span>
                <span className="discovery-option-card__sub">{addon.note}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 5 (Lightweight Number Capture — Zero <form> Tags) */}
      {step === 5 && (
        <div key="step-5" className="discovery-stage">
          <h2 className="discovery-stage__heading">
            Drop your WhatsApp number to send your brief.
          </h2>
          <p className="discovery-stage__sub">
            One quick number—our founder-led Hyderabad team replies directly.
          </p>

          <div className="discovery-summary-box">
            <div>
              <span className="discovery-summary-item__label">Building</span>
              <span className="discovery-summary-item__val">
                {activeBuild ? activeBuild.title : 'Not selected'}
              </span>
            </div>
            <div>
              <span className="discovery-summary-item__label">Primary Goal</span>
              <span className="discovery-summary-item__val">
                {selectedGoal || 'General consultation'}
              </span>
            </div>
            <div>
              <span className="discovery-summary-item__label">Timeline</span>
              <span className="discovery-summary-item__val">
                {selectedTimeline || 'Flexible'}
              </span>
            </div>
            <div>
              <span className="discovery-summary-item__label">Growth Stack</span>
              <span className="discovery-summary-item__val">
                {selectedAddon || 'Core Build Only'}
              </span>
            </div>
          </div>

          <div className="discovery-finish-inputs">
            <label className="discovery-input-group discovery-input-group--full">
              <span className="discovery-input-label">
                WhatsApp / Phone Number *
              </span>
              <input
                type="tel"
                className="discovery-input"
                placeholder="e.g., 97030 12914"
                value={whatsappNumber}
                onFocus={ensureFormStart}
                onChange={(e) => {
                  ensureFormStart();
                  setWhatsappNumber(e.target.value);
                  if (error) setError('');
                }}
              />
            </label>
          </div>

          {error && (
            <div className="discovery-error" role="alert">
              {error}
            </div>
          )}

          <div className="discovery-finish-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => handleSend('whatsapp')}
            >
              <span>Open in WhatsApp</span>
              <ArrowUpRightIcon size={17} />
            </button>
            <button
              type="button"
              className="btn btn--dark"
              onClick={() => handleSend('email')}
            >
              <span>{AGENCY_PROFILE.primaryCtaLabel}</span>
              <ArrowUpRightIcon size={17} />
            </button>
            <a
              href="tel:9703012914"
              className="btn btn--outline"
              onClick={() => trackPhoneClick('contact_discovery_flow')}
            >
              <span>Call 97030 12914</span>
            </a>
          </div>

          {sentVia && (
            <div className="discovery-sent-banner">
              Brief prepared for <strong>{sentVia}</strong>! Prefer a direct
              call right now? Tap{' '}
              <a
                href="tel:9703012914"
                onClick={() => trackPhoneClick('contact_discovery_flow')}
              >
                97030 12914
              </a>{' '}
              or{' '}
              <a
                href="tel:9182041323"
                onClick={() => trackPhoneClick('contact_discovery_flow')}
              >
                9182041323
              </a>
              .
            </div>
          )}
        </div>
      )}
    </div>
  );
}
