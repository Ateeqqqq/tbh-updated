/**
 * Google Tag Manager / dataLayer tracking helpers for The Buzz Media.
 */

function pushToDataLayer(payload) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackFormStart(formName) {
  pushToDataLayer({
    event: 'form_start',
    form_name: formName,
  });
}

export function trackGenerateLead(formName, method = 'form') {
  pushToDataLayer({
    event: 'generate_lead',
    form_name: formName,
    lead_method: method || 'form',
  });
}

export function trackWhatsAppClick(location) {
  pushToDataLayer({
    event: 'click_whatsapp',
    click_location: location,
  });
}

export function trackPhoneClick(location) {
  pushToDataLayer({
    event: 'click_phone',
    click_location: location,
  });
}

export function trackEmailClick(location) {
  pushToDataLayer({
    event: 'click_email',
    click_location: location,
  });
}
