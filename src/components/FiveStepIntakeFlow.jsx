import { useState } from 'react';
import { AGENCY_PROFILE } from '../data/agencyData';
import {
  trackFormStart,
  trackGenerateLead,
  trackWhatsAppClick,
} from '../utils/analytics';
import './FiveStepIntakeFlow.css';

const SERVICE_OPTIONS = [
  'Web Design & Development',
  'Mobile App',
  'SEO / AEO / GEO',
  'Performance Ads & Social',
  'AI & WhatsApp Automation',
  'Other',
];

const DURATION_STEPS = ['1 Week', '2 Weeks', '4 Weeks', '6 Weeks', '8+ Weeks'];
const BUDGET_STEPS = ['₹25K', '₹50K', '₹1L', '₹2.5L', '₹5L+'];

export function FiveStepIntakeFlow({ title = 'Start a Project Brief' }) {
  const [step, setStep] = useState(1);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [projectName, setProjectName] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [selectedServices, setSelectedServices] = useState([
    'Web Design & Development',
  ]);
  const [durationIdx, setDurationIdx] = useState(2);
  const [budgetIdx, setBudgetIdx] = useState(1);
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');

  const markStarted = () => {
    if (!started) {
      setStarted(true);
      trackFormStart('five_step_intake');
    }
  };

  const toggleService = (service) => {
    markStarted();
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const isStepValid = () => {
    if (step === 1) return projectName.trim().length > 0;
    if (step === 2) return projectBrief.trim().length > 0;
    if (step === 3) return selectedServices.length > 0;
    if (step === 4) return true;
    if (step === 5) return email.trim().length > 0 || phone.trim().length > 0;
    return true;
  };

  const handleNext = () => {
    markStarted();
    if (!isStepValid()) return;
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSend = () => {
    if (!isStepValid()) return;
    trackGenerateLead('five_step_intake', 'whatsapp');
    trackWhatsAppClick('five_step_intake');
    setSubmitted(true);

    const message = [
      `Hi The Buzz Media, new project brief:`,
      `Project: ${projectName}`,
      `Brief: ${projectBrief}`,
      `Services: ${selectedServices.join(', ')}`,
      `Timeline: ${DURATION_STEPS[durationIdx]}`,
      `Budget: ${BUDGET_STEPS[budgetIdx]}`,
      `Email: ${email || 'Not provided'}`,
      `Phone: ${countryCode} ${phone || 'Not provided'}`,
    ].join('\n');

    const waUrl = `https://wa.me/919703012914?text=${encodeURIComponent(
      message
    )}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="intake-card">
      <div className="intake-card__progress" aria-hidden="true">
        <div
          className="intake-card__progress-fill"
          style={{ width: `${(step / 5) * 100}%` }}
        />
      </div>

      <div className="intake-card__header">
        <h2 className="intake-card__title">{title}</h2>
        <span className="intake-card__step">Step {step} of 5</span>
      </div>

      <div className="intake-card__body" key={step}>
        {step === 1 && (
          <div className="intake-card__panel">
            <h3 className="intake-card__question">
              Question 1: What&apos;s the name of your project or brand?
            </h3>
            <input
              type="text"
              className="intake-card__input"
              placeholder="e.g., Interior Solutions or My Store"
              value={projectName}
              onChange={(e) => {
                markStarted();
                setProjectName(e.target.value);
              }}
            />
          </div>
        )}

        {step === 2 && (
          <div className="intake-card__panel">
            <h3 className="intake-card__question">
              Question 2: Can you briefly describe what it&apos;s about?
            </h3>
            <textarea
              className="intake-card__input intake-card__textarea"
              rows={4}
              placeholder="Tell us what you're building, your audience, and your main goal..."
              value={projectBrief}
              onChange={(e) => {
                markStarted();
                setProjectBrief(e.target.value);
              }}
            />
          </div>
        )}

        {step === 3 && (
          <div className="intake-card__panel">
            <h3 className="intake-card__question">
              Question 3: What kind of services are you looking for?
            </h3>
            <div className="intake-card__checks">
              {SERVICE_OPTIONS.map((service) => {
                const checked = selectedServices.includes(service);
                return (
                  <button
                    key={service}
                    type="button"
                    className={`intake-card__check-row ${
                      checked ? 'intake-card__check-row--selected' : ''
                    }`}
                    onClick={() => toggleService(service)}
                  >
                    <span className="intake-card__checkbox" aria-hidden="true">
                      {checked ? '✓' : ''}
                    </span>
                    <span>{service}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="intake-card__panel">
            <h3 className="intake-card__question">
              Question 4: How long do you think this will take, and what&apos;s
              your budget?
            </h3>

            <div className="intake-card__sliders">
              <div className="intake-card__slider-group">
                <div className="intake-card__slider-head">
                  <span>Duration</span>
                  <strong>{DURATION_STEPS[durationIdx]}</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={DURATION_STEPS.length - 1}
                  value={durationIdx}
                  onChange={(e) => {
                    markStarted();
                    setDurationIdx(Number(e.target.value));
                  }}
                  className="intake-card__range"
                />
              </div>

              <div className="intake-card__slider-group">
                <div className="intake-card__slider-head">
                  <span>Budget</span>
                  <strong>{BUDGET_STEPS[budgetIdx]}</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={BUDGET_STEPS.length - 1}
                  value={budgetIdx}
                  onChange={(e) => {
                    markStarted();
                    setBudgetIdx(Number(e.target.value));
                  }}
                  className="intake-card__range"
                />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="intake-card__panel">
            <h3 className="intake-card__question">
              Question 5: Where can we reach you?
            </h3>
            <div className="intake-card__contact-fields">
              <input
                type="email"
                className="intake-card__input"
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  markStarted();
                  setEmail(e.target.value);
                }}
              />
              <div className="intake-card__phone-row">
                <select
                  className="intake-card__input intake-card__code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  aria-label="Country code"
                >
                  <option value="+91">+91</option>
                  <option value="+971">+971</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
                <input
                  type="tel"
                  className="intake-card__input"
                  placeholder="Phone / WhatsApp Number"
                  value={phone}
                  onChange={(e) => {
                    markStarted();
                    setPhone(e.target.value);
                  }}
                />
              </div>
            </div>
            {submitted && (
              <p className="intake-card__confirmed">
                Brief sent! WhatsApp opened to {AGENCY_PROFILE.phones[0].display}.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="intake-card__controls">
        <button
          type="button"
          className="intake-card__btn"
          onClick={handleBack}
          disabled={step === 1}
        >
          Back
        </button>

        {step < 5 ? (
          <button
            type="button"
            className="intake-card__btn intake-card__btn--primary"
            onClick={handleNext}
            disabled={!isStepValid()}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="intake-card__btn intake-card__btn--primary"
            onClick={handleSend}
            disabled={!isStepValid()}
          >
            Send
          </button>
        )}
      </div>
    </div>
  );
}
