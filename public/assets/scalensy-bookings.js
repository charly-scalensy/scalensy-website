const MEASUREMENT_ID = 'G-P8W5DXKGW5';
const STORAGE_KEY = 'scalensy_confirmed_cal_bookings_v1';

function readCalendarMessage(event, context) {
  if (event.origin !== context.origin || event.source !== context.source) return null;
  const detail = event.data;
  if (!detail || typeof detail !== 'object' || detail.originator !== 'CAL') return null;
  if (typeof detail.type !== 'string' || detail.namespace !== context.namespace || detail.fullType !== `CAL:${context.namespace}:${detail.type}`) return null;
  return detail;
}

export function readCalendarHeight(event, context) {
  const detail = readCalendarMessage(event, context);
  if (detail?.type !== '__dimensionChanged') return null;
  const height = detail.data?.iframeHeight;
  // Reject malformed sizes; retain scrolling as a fallback if Cal sends no usable size.
  if (typeof height !== 'number' || !Number.isFinite(height) || height < 240 || height > 10000) return null;
  return Math.max(320, Math.ceil(height));
}

// Cal.com protocol: packages/embeds/embed-core/src/{sdk-action-manager,embed-iframe}.ts.
export function readConfirmedBooking(event, context) {
  if (event.origin !== context.origin || event.source !== context.source) return null;
  const detail = event.data;
  if (!detail || typeof detail !== 'object' || detail.originator !== 'CAL') return null;
  if (detail.fullType !== `CAL:${context.namespace}:bookingSuccessfulV2` || detail.type !== 'bookingSuccessfulV2' || detail.namespace !== context.namespace) return null;
  const data = detail.data;
  if (!data || typeof data !== 'object' || typeof data.uid !== 'string' || !/^[A-Za-z0-9_-]{6,160}$/.test(data.uid)) return null;
  if (String(data.status || '').toUpperCase() !== 'ACCEPTED' || data.paymentRequired !== false) return null;
  return {uid: data.uid};
}

export function createBookingTracker({hasConsent, emit, storage}) {
  const seen = new Set();
  return booking => {
    if (!booking || seen.has(booking.uid)) return false;
    seen.add(booking.uid);
    // No deferred replay of a booking received without Analytics consent.
    if (!hasConsent()) return false;
    let previous = [];
    try {
      const saved = JSON.parse(storage?.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) previous = saved.filter(uid => typeof uid === 'string').slice(-50);
    } catch (_) { /* Storage is optional; the in-memory guard remains active. */ }
    if (previous.includes(booking.uid)) return false;
    try { storage?.setItem(STORAGE_KEY, JSON.stringify([...previous, booking.uid].slice(-50))); } catch (_) {}
    // Never pass names, emails, booking identifiers, meeting URLs or the raw payload to Google.
    const common = {send_to: MEASUREMENT_ID, booking_method: 'calcom', event_category: 'booking'};
    emit('appointment_booked', common);
    emit('generate_lead', {...common, lead_method: 'calendar'});
    return true;
  };
}

export function initializeCalendar(win) {
  const frame = win.document.getElementById('scalensy-calendar');
  if (!frame) return;
  const url = new URL(frame.src);
  const context = {origin: url.origin, source: frame.contentWindow, namespace: url.searchParams.get('embed') || ''};
  const hasConsent = () => win.ScalensyConsent?.hasAnalyticsConsent() === true;
  const emit = (name, params) => { if (typeof win.gtag === 'function') win.gtag('event', name, params); };
  let storage;
  try { storage = win.sessionStorage; } catch (_) {}
  const track = createBookingTracker({hasConsent, emit, storage});
  const status = win.document.querySelector('[data-calendar-status]');
  let ready = false, started = false, waitTimer;
  const setStatus = message => {
    if (!status) return;
    status.textContent = message;
    status.hidden = !message;
  };
  const markReady = () => {
    ready = true;
    win.clearTimeout(waitTimer);
    setStatus('');
  };
  const startLoading = () => {
    if (started || ready) return;
    started = true;
    frame.loading = 'eager';
    setStatus('Chargement des créneaux…');
    waitTimer = win.setTimeout(() => {
      if (!ready) setStatus('Le calendrier prend un peu de temps. Vous pouvez aussi ouvrir la réservation directement.');
    }, 15000);
  };
  if ('IntersectionObserver' in win) {
    const observer = new win.IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        startLoading();
        observer.disconnect();
      }
    }, {rootMargin:'600px 0px'});
    observer.observe(frame);
  } else {
    startLoading();
  }
  win.addEventListener('message', event => {
    // The WindowProxy remains stable when the embedded calendar navigates.
    context.source = frame.contentWindow;
    const detail = readCalendarMessage(event, context);
    if (!detail) return;
    if (detail.type === '__iframeReady') {
      frame.contentWindow.postMessage({
        originator: 'CAL',
        method: 'ui',
        arg: {hideEventTypeDetails: true, showTimezoneWhenEventDetailsHidden: true}
      }, context.origin);
      frame.contentWindow.postMessage({originator: 'CAL', method: 'parentKnowsIframeReady', arg: {}}, context.origin);
    }
    const height = readCalendarHeight(event, context);
    if (height !== null) frame.style.height = `${height}px`;
    if (detail.type === 'linkReady' || detail.type === 'bookerReady') markReady();
    if (detail.type === 'linkFailed') {
      win.clearTimeout(waitTimer);
      setStatus('Le calendrier ne se charge pas. Vous pouvez ouvrir la réservation directement.');
    }
    const booking = readConfirmedBooking(event, context);
    if (booking) { markReady(); track(booking); }
  });
  win.document.querySelectorAll('a[href="#reservation"]').forEach(link => {
    link.addEventListener('click', () => {
      startLoading();
      if (!hasConsent()) return;
      const offer = ['data','setup','managed','calling'].includes(link.dataset.offer) ? link.dataset.offer : 'website';
      emit('calendar_open', {send_to: MEASUREMENT_ID, offer});
    });
  });
  win.document.querySelectorAll('a[href^="https://app.eu.cal.com/"]').forEach(link => {
    link.addEventListener('click', () => {
      if (hasConsent()) emit('calendar_external', {send_to: MEASUREMENT_ID});
    });
  });
}

if (typeof window !== 'undefined') initializeCalendar(window);
