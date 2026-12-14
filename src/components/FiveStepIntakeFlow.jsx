import { useState } from 'react';
import { AGENCY_PROFILE } from '../data/agencyData';
import { trackFormStart, trackGenerateLead, trackWhatsAppClick } from '../utils/analytics';
import './FiveStepIntakeFlow.css';

const PROJECT_INTERESTS = [
  'Website',
  'Mobile App',
  'Web App / ERP',
  'Growth & Ads',
  'AI & Content',
  'WhatsApp Funnel',
  'Guide Me',
];

const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹4,00,000',
  '₹4,00,000+',
];

const TIMELINE_OPTIONS = [
  'Immediate (2–4 weeks)',
  '1–2 months',
  'Flexible / Planning',
];

export function FiveStepIntakeFlow({ surface = 'dark', title = 'Start a Project Brief' }) {
  const [step, setStep] = useState(1);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    company: '',
    city: '',
    interest: 'Website',
    budget: '₹50,000 – ₹1,50,000',
    timeline: '1–2 months',
  });

  const markStarted = () => {
    if (!started) {
      setStarted(true);
      trackFormStart('five_step_intake');
    }
  };

  const updateField = (field, value) => {
    markStarted();
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    markStarted();
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = () => {
    trackGenerateLead('five_step_intake', 'whatsapp');
    trackWhatsAppClick('five_step_intake');
    setSubmitted(true);

    const message = [
      `Hi The Buzz Media, I'd like to start a project brief:`,
      `Name: ${formData.name || 'Not specified'}`,
      `Phone: ${formData.phone || 'Not specified'}`,
      `Company: ${formData.company || 'Not specified'} (${formData.city || 'Hyderabad'})`,
      `Interest: ${formData.interest}`,
      `Budget: ${formData.budget}`,
      `Timeline: ${formData.timeline}`,
    ].join('\n');

    const waUrl = `https://wa.me/919703012914?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className={`intake-flow intake-flow--${surface}`}>
      <div className="intake-flow__header">
        <h2 className="intake-flow__title">{title}</h2>
        <div className="intake-flow__progress" aria-label={`Step ${step} of 5`}>
          <span>Step {step} of 5</span>
        </div>
      </div>

      <div className="intake-flow__steps" role="tablist" aria-label="Brief steps">
        {[
          'Contact Information',
          'Company Details',
          'Project Interest',
          'Budget and Timeline',
          'Submit',
        ].map((label, idx) => {
          const stepNum = idx + 1;
          return (
            <button
              key={label}
              type="button"
              className={`intake-flow__step-btn ${
                step === stepNum ? 'intake-flow__step-btn--active' : ''
              }`}
              onClick={() => setStep(stepNum)}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="intake-flow__body">
        {step === 1 && (
          <div className="intake-flow__panel">
            <h3 className="intake-flow__panel-title">Contact Information</h3>
            <div className="intake-flow__fields">
              <label className="intake-flow__label">
                <span>Your Name</span>
                <input
                  type="text"
                  className="intake-flow__input"
                  placeholder="e.g. Aarav Sharma"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                />
              </label>
              <label className="intake-flow__label">
                <span>WhatsApp or Phone Number</span>
                <input
                  type="tel"
                  className="intake-flow__input"
                  placeholder="e.g. +91 97030 12914"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="intake-flow__panel">
            <h3 className="intake-flow__panel-title">Company Details</h3>
            <div className="intake-flow__fields">
              <label className="intake-flow__label">
                <span>Brand or Company Name</span>
                <input
                  type="text"
                  className="intake-flow__input"
                  placeholder="e.g. Sorta / Interior Solutions"
                  value={formData.company}
                  onChange={(e) => updateField('company', e.target.value)}
                />
              </label>
              <label className="intake-flow__label">
                <span>City or Target Market</span>
                <input
                  type="text"
                  className="intake-flow__input"
                  placeholder="e.g. Hyderabad, India / UAE / US"
                  value={formData.city}
                  onChange={(e) => updateField('city', e.target.value)}
                />
              </label>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="intake-flow__panel">
            <h3 className="intake-flow__panel-title">Project Interest</h3>
            <div className="intake-flow__options">
              {PROJECT_INTERESTS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={`intake-flow__option ${
                    formData.interest === option ? 'intake-flow__option--selected' : ''
                  }`}
                  onClick={() => updateField('interest', option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="intake-flow__panel">
            <h3 className="intake-flow__panel-title">Budget and Timeline</h3>
            <div className="intake-flow__split">
              <div>
                <p className="intake-flow__sublabel">Estimated Budget</p>
                <div className="intake-flow__options">
                  {BUDGET_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`intake-flow__option ${
                        formData.budget === option ? 'intake-flow__option--selected' : ''
                      }`}
                      onClick={() => updateField('budget', option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="intake-flow__sublabel">Target Timeline</p>
                <div className="intake-flow__options">
                  {TIMELINE_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={`intake-flow__option ${
                        formData.timeline === option ? 'intake-flow__option--selected' : ''
                      }`}
                      onClick={() => updateField('timeline', option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="intake-flow__panel">
            <h3 className="intake-flow__panel-title">Submit</h3>
            <div className="intake-flow__summary">
              <div>
                <strong>Contact:</strong> {formData.name || 'Not specified'} (
                {formData.phone || 'Not specified'})
              </div>
              <div>
                <strong>Company:</strong> {formData.company || 'Not specified'} —{' '}
                {formData.city || 'Hyderabad'}
              </div>
              <div>
                <strong>Project Interest:</strong> {formData.interest}
              </div>
              <div>
                <strong>Budget &amp; Timeline:</strong> {formData.budget} ·{' '}
                {formData.timeline}
              </div>
            </div>
            {submitted && (
              <p className="intake-flow__confirmed">
                Brief prepared. WhatsApp opened to {AGENCY_PROFILE.phones[0].display}.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="intake-flow__controls">
        <button
          type="button"
          className="intake-flow__nav-btn"
          onClick={handleBack}
          disabled={step === 1}
        >
          Back
        </button>

        {step < 5 ? (
          <button
            type="button"
            className="intake-flow__nav-btn intake-flow__nav-btn--primary"
            onClick={handleNext}
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            className="intake-flow__nav-btn intake-flow__nav-btn--primary"
            onClick={handleSubmit}
          >
            Submit via WhatsApp
          </button>
        )}
      </div>
    </div>
  );
}
