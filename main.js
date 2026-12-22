/* Visitas del dueño fuera de GA4: abrir una vez cualquier página con ?interno=1 marca ESTE
   navegador (?interno=0 lo desmarca). ga-disable-<ID> es el apagador oficial de Google y GTM lo
   respeta. Va primero porque GTM carga hasta la interacción o 1.5 s después del load. */
(function() {
try {
var q = location.search.match(/[?&]interno=([01])(?:&|$)/);
if (q) { if (q[1] === '1') localStorage.setItem('pcp_interno', '1'); else localStorage.removeItem('pcp_interno'); }
if (localStorage.getItem('pcp_interno') === '1') {
window['ga-disable-G-NSV2K9N2ZD'] = true;
window['ga-disable-G-4RMP5VDR67'] = true;
}
} catch (e) {}
})();
(function() {
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
if (!mobileMenuBtn || !navMenu) return;
let scrollY = 0;
function openMenu() {
scrollY = window.scrollY;
document.body.style.top = '-' + scrollY + 'px';
document.body.classList.add('menu-open');
navMenu.classList.add('active');
mobileMenuBtn.classList.add('active');
mobileMenuBtn.setAttribute('aria-expanded', 'true');
mobileMenuBtn.setAttribute('aria-label', 'Cerrar menú de navegación');
}
function closeMenu() {
const savedScrollY = scrollY;
document.body.classList.remove('menu-open');
document.body.style.top = '';
navMenu.classList.remove('active');
mobileMenuBtn.classList.remove('active');
mobileMenuBtn.setAttribute('aria-expanded', 'false');
mobileMenuBtn.setAttribute('aria-label', 'Abrir menú de navegación');
window.scrollTo(0, savedScrollY);
}
mobileMenuBtn.addEventListener('click', () => {
if (document.body.classList.contains('menu-open')) {
closeMenu();
} else {
openMenu();
}
});
document.querySelectorAll('.nav-link').forEach(link => {
link.addEventListener('click', closeMenu);
});
})();
(function() {
var nav = document.querySelector('.nav');
if (!nav) return;
var ticking = false;
function updateNav() {
if (window.scrollY > 50) {
nav.classList.add('nav-scrolled');
} else {
nav.classList.remove('nav-scrolled');
}
ticking = false;
}
window.addEventListener('scroll', function() {
if (!ticking) {
requestAnimationFrame(updateNav);
ticking = true;
}
}, { passive: true });
updateNav();
})();
(function() {
var el = document.getElementById('urgency-text');
if (!el) return;
var h = new Date().getHours();
if (h >= 7 && h < 22) {
el.textContent = 'Disponible ahora \u2013 respuesta r\u00e1pida por WhatsApp';
} else {
el.textContent = 'Servicio nocturno activo';
}
})();
(function() {
const form = document.getElementById('contact-form');
if (!form) return; 
const nombreField = document.getElementById('nombre');
const telefonoField = document.getElementById('telefono');
const emailField = document.getElementById('email');
const mensajeField = document.getElementById('mensaje');
const submitBtn = form.querySelector('button[type="submit"]');
const validators = {
nombre: (value) => value.trim().length >= 2,
telefono: (value) => /^[0-9]{10}$/.test(value.replace(/\s/g, '')),
email: (value) => value.trim() === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
mensaje: (value) => value.trim().length >= 10
};
function validateField(field, validatorKey) {
const value = field.value;
const fieldWrapper = field.closest('.form-field');
const isValid = validators[validatorKey](value);
if (value.length === 0) {
fieldWrapper.classList.remove('valid', 'invalid');
} else if (isValid) {
fieldWrapper.classList.remove('invalid');
fieldWrapper.classList.add('valid');
} else {
fieldWrapper.classList.remove('valid');
fieldWrapper.classList.add('invalid');
}
updateSubmitButton();
return isValid;
}
function isFormValid() {
return validators.nombre(nombreField.value) &&
validators.telefono(telefonoField.value) &&
validators.email(emailField.value) &&
validators.mensaje(mensajeField.value);
}
function updateSubmitButton() {
if (isFormValid()) {
submitBtn.disabled = false;
submitBtn.style.opacity = '1';
submitBtn.style.cursor = 'pointer';
} else {
submitBtn.disabled = true;
submitBtn.style.opacity = '0.6';
submitBtn.style.cursor = 'not-allowed';
}
}
nombreField.addEventListener('input', () => validateField(nombreField, 'nombre'));
nombreField.addEventListener('blur', () => validateField(nombreField, 'nombre'));
telefonoField.addEventListener('input', () => {
telefonoField.value = telefonoField.value.replace(/\D/g, '');
validateField(telefonoField, 'telefono');
});
telefonoField.addEventListener('blur', () => validateField(telefonoField, 'telefono'));
emailField.addEventListener('input', () => validateField(emailField, 'email'));
emailField.addEventListener('blur', () => validateField(emailField, 'email'));
mensajeField.addEventListener('input', () => validateField(mensajeField, 'mensaje'));
mensajeField.addEventListener('blur', () => validateField(mensajeField, 'mensaje'));
updateSubmitButton();
})();
(function() {
const form = document.getElementById('contact-form');
if (!form) return;
form.addEventListener('submit', async function(e) {
e.preventDefault();
// La pestaña de WhatsApp se abre AQUI, con la activacion del usuario todavia viva.
// Si se abriera despues del `await fetch(...)` el navegador la bloquea como popup y el
// cliente nunca ve el mensaje pre-llenado (bug 2026-09-03).
let waTab = null;
try { waTab = window.open('', '_blank'); } catch (err) { waTab = null; }
const formData = new FormData(this);
const nombre = formData.get('nombre');
const telefono = formData.get('telefono');
const email = formData.get('email') || 'no lo dejó';
const mensaje = formData.get('mensaje');
const leadData = {
timestamp: new Date().toISOString(),
nombre: nombre,
telefono: telefono,
email: email,
mensaje: mensaje,
source: 'homepage_form',
url: window.location.href
};
try {
const leads = JSON.parse(localStorage.getItem('plomero_leads') || '[]');
leads.push(leadData);
localStorage.setItem('plomero_leads', JSON.stringify(leads));
} catch (e) {
}
try {
const response = await fetch('/', {
method: 'POST',
headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
body: new URLSearchParams(formData).toString()
});
if (response.ok) {
const whatsappMessage = `Hola! Solicito cotización de servicios de plomería:\n\n` +
`Nombre: ${nombre}\n` +
`Teléfono: ${telefono}\n` +
`Email: ${email}\n` +
`Mensaje: ${mensaje}`;
const whatsappURL = `https://wa.me/526674787021?text=${encodeURIComponent(whatsappMessage)}`;
if (waTab && !waTab.closed) {
waTab.location.href = whatsappURL;
} else {
window.open(whatsappURL, '_blank');
}
window.location.href = '/gracias';
} else {
throw new Error('Netlify form submission failed');
}
} catch (error) {
alert('No pudimos enviar el formulario. Te llevamos a WhatsApp para atenderte de inmediato.');
const whatsappMessage = `Hola! Solicito cotización de servicios de plomería:\n\n` +
`Nombre: ${nombre}\n` +
`Teléfono: ${telefono}\n` +
`Email: ${email}\n` +
`Mensaje: ${mensaje}`;
const whatsappURL = `https://wa.me/526674787021?text=${encodeURIComponent(whatsappMessage)}`;
if (waTab && !waTab.closed) {
waTab.location.href = whatsappURL;
} else {
window.location.href = whatsappURL;
}
}
});
})();
(function(){
var PATH = location.pathname;
var wa = document.getElementById("cta-whatsapp");
var tl = document.getElementById("cta-llamar");
window.dataLayer = window.dataLayer || [];
function pushEvt(type, label) {
try {
window.dataLayer.push({
event: "cta_click",
cta_type: type,
cta_label: label,
page: PATH
});
} catch(e) {}
}
if (wa) {
wa.addEventListener("click", function() {
pushEvt("whatsapp", "cta_floating");
});
}
if (tl) {
tl.addEventListener("click", function() {
pushEvt("llamar", "cta_floating");
});
}
})();
(function(){
window.dataLayer=window.dataLayer||[];
document.querySelectorAll(".site-mini-nav a").forEach(function(a){
if(a.dataset.navBound==="1") return; a.dataset.navBound="1";
a.addEventListener("click", function(){
try{ dataLayer.push({event:"nav_click", nav_label:a.textContent.trim(), nav_href:a.getAttribute("href"), page:location.pathname}); }catch(e){}
});
});
})();
(typeof requestIdleCallback === 'function' ? requestIdleCallback : setTimeout)(function() {
document.querySelectorAll('.seo-card[data-event="click_seo_card"]').forEach(function(card) {
card.addEventListener('click', function(e) {
var cardName = this.getAttribute('data-card-name');
var cardPosition = this.getAttribute('data-card-position');
var cardHref = this.getAttribute('href');
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'click_seo_card',
'card_name': cardName,
'card_position': cardPosition,
'card_url': cardHref,
'page_location': window.location.pathname
});
} catch(e) {
}
});
});
var scrollDepths = [25, 50, 75, 90];
var scrollTracked = {};
var scrollTicking = false;
var cachedScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
window.addEventListener('resize', function() {
cachedScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
}, { passive: true });
window.addEventListener('scroll', function() {
if (scrollTicking) return;
scrollTicking = true;
requestAnimationFrame(function() {
if (cachedScrollableHeight <= 0) { scrollTicking = false; return; }
var scrollPercent = Math.round((window.scrollY / cachedScrollableHeight) * 100);
for (var i = 0; i < scrollDepths.length; i++) {
var depth = scrollDepths[i];
if (scrollPercent >= depth && !scrollTracked[depth]) {
scrollTracked[depth] = true;
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'scroll_depth',
'scroll_percentage': depth,
'page_location': window.location.pathname
});
} catch(e) {}
}
}
scrollTicking = false;
});
}, { passive: true });
});
setTimeout(function() {
var popup = document.getElementById('exit-intent-popup');
if (!popup) return;
var closeBtn = document.querySelector('.exit-popup-close');
var whatsappBtn = document.getElementById('exit-popup-whatsapp');
var phoneBtn = document.getElementById('exit-popup-phone');
var popupShown = false;
var SESSION_KEY = 'exitPopupShown';
if (sessionStorage.getItem(SESSION_KEY)) return;
function isMobile() {
return window.innerWidth <= 768 || 'ontouchstart' in window;
}
function showPopup() {
if (popupShown) return;
popupShown = true;
sessionStorage.setItem(SESSION_KEY, 'true');
popup.style.display = 'flex';
document.body.style.overflow = 'hidden';
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'exit_intent_shown',
'page_location': window.location.pathname,
'trigger': isMobile() ? 'mobile_back' : 'desktop_mouseleave'
});
} catch(e) {}
}
function hidePopup() {
popup.style.display = 'none';
document.body.style.overflow = '';
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'exit_intent_closed',
'page_location': window.location.pathname
});
} catch(e) {}
}
if (!isMobile()) {
document.addEventListener('mouseleave', function(e) {
if (e.clientY < 10) showPopup();
});
}
if (isMobile()) {
history.pushState(null, '', location.href);
window.addEventListener('popstate', function() {
if (!popupShown) {
showPopup();
history.pushState(null, '', location.href);
}
});
}
if (closeBtn) {
closeBtn.addEventListener('click', function(e) {
e.preventDefault();
hidePopup();
});
}
popup.addEventListener('click', function(e) {
if (e.target === popup) {
hidePopup();
}
});
document.addEventListener('keydown', function(e) {
if (popup.style.display === 'flex' && e.key === 'Escape') {
hidePopup();
}
});
if (whatsappBtn) {
whatsappBtn.addEventListener('click', function() {
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'exit_intent_whatsapp_click',
'page_location': window.location.pathname
});
} catch(e) {}
});
}
if (phoneBtn) {
phoneBtn.addEventListener('click', function() {
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'exit_intent_phone_click',
'page_location': window.location.pathname
});
} catch(e) {}
});
}
}, 2500);
if ('serviceWorker' in navigator) {
window.addEventListener('load', () => {
navigator.serviceWorker.register('/sw.js')
.then(registration => {
})
.catch(err => {
});
});
}
(typeof requestIdleCallback === 'function' ? requestIdleCallback : setTimeout)(function() {
var floatingBtns = document.querySelectorAll('.floating-btn');
if (!floatingBtns.length) return;
var criticalSections = document.querySelectorAll('#contacto, .footer, .contact-form, .map-embed');
if (!criticalSections.length) return;
var isHidden = false;
var menuOpen = false;
var bodyObserver = new MutationObserver(function(mutations) {
menuOpen = document.body.classList.contains('menu-open');
});
bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
function updateVisibility(shouldHide) {
if (shouldHide === isHidden) return;
isHidden = shouldHide;
var opacity = shouldHide ? '0' : '1';
var pointer = shouldHide ? 'none' : 'auto';
for (var i = 0; i < floatingBtns.length; i++) {
floatingBtns[i].style.opacity = opacity;
floatingBtns[i].style.pointerEvents = pointer;
}
}
var observer = new IntersectionObserver(function(entries) {
var anyVisible = false;
for (var i = 0; i < entries.length; i++) {
if (entries[i].isIntersecting && entries[i].intersectionRatio > 0.3) {
anyVisible = true;
break;
}
}
if (!menuOpen) updateVisibility(anyVisible);
}, {
threshold: [0, 0.3, 0.5],
rootMargin: '0px 0px -100px 0px'
});
criticalSections.forEach(function(section) {
observer.observe(section);
});
});
(function() {
var timeOnPageSegments = [30, 60, 120, 300];
var timeTracked = {};
var trackedCount = 0;
var startTime = Date.now();
var timerId = setInterval(function() {
var currentTime = Math.floor((Date.now() - startTime) / 1000);
for (var i = 0; i < timeOnPageSegments.length; i++) {
var segment = timeOnPageSegments[i];
if (currentTime >= segment && !timeTracked[segment]) {
timeTracked[segment] = true;
trackedCount++;
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'page_time_milestone',
'time_seconds': segment,
'page_location': window.location.pathname
});
} catch(e) {}
}
}
if (trackedCount === timeOnPageSegments.length) clearInterval(timerId);
}, 1000);
})();
(function() {
var mainNavLinks = document.querySelectorAll('a[href^="/servicios/"], a[href^="/blog/"]');
mainNavLinks.forEach(function(link) {
link.addEventListener('click', function(e) {
var href = this.getAttribute('href');
var text = this.textContent.trim().substring(0, 100);
var pageType = 'internal_link';
if (href.includes('/servicios/')) pageType = 'service_page';
if (href.includes('/blog/')) pageType = 'blog_page';
if (href.includes('/plomero-colonias-culiacan/')) pageType = 'colony_page';
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'internal_link_click',
'link_text': text,
'link_url': href,
'page_type': pageType,
'page_location': window.location.pathname
});
} catch(e) {}
});
});
})();
(function() {
var pathname = window.location.pathname;
if (pathname.includes('/servicios/')) {
var serviceMatch = pathname.match(/servicios\/([^\/]+)/);
var serviceName = serviceMatch ? serviceMatch[1].replace(/-/g, ' ') : 'unknown';
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'view_service_page',
'service_name': serviceName,
'page_location': pathname
});
} catch(e) {}
}
var colonyMatch = pathname.match(/plomero-colonias-culiacan\/([^\/]+)/);
if (colonyMatch) {
var colonyName = colonyMatch[1].replace(/-/g, ' ');
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'view_colony_page',
'colony_name': colonyName,
'page_location': pathname
});
} catch(e) {}
}
if (pathname.includes('/blog/')) {
var postMatch = pathname.match(/blog\/([^\/]+)/);
var postTitle = postMatch ? postMatch[1].replace(/-/g, ' ') : 'unknown';
try {
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({
'event': 'view_blog_post',
'post_title': postTitle,
'page_location': pathname
});
} catch(e) {}
}
})();
/* Lead tracking UNIVERSAL: cualquier clic a WhatsApp o telefono, en CUALQUIER pagina
   (hero, flotantes, inline, paginas de servicio). Empuja generate_lead a dataLayer en el
   momento del clic (queda en la cola aunque GTM cargue diferido). Listener delegado en captura. */
(function() {
  // Dónde está el botón: permite comparar qué CTA convierte (flotante vs hero vs cuerpo...).
  function ubicacion(el) {
    if (el.closest('.floating-btn, .floating-whatsapp, .floating-call')) return 'flotante';
    if (el.closest('[class*="exit-intent"], [id*="exit-intent"]')) return 'exit_intent';
    if (el.closest('nav')) return 'menu';
    if (el.closest('header, .hero, #inicio')) return 'hero';
    if (el.closest('footer')) return 'footer';
    if (el.closest('article')) return 'articulo';
    var sec = el.closest('section[id]');
    return sec ? sec.id : 'cuerpo';
  }
  // BUZÓN (4-oct-2026): si el cliente toca WhatsApp/Llamar antes de que GA4 termine de cargar
  // (~2 s en 4G), el celular se cambia de app y el aviso por GTM se pierde. En ese caso el aviso
  // va DIRECTO a GA4 con sendBeacon, que el navegador entrega aunque la página quede pausada.
  // Si GA4 ya cargó, va por dataLayer → GTM como siempre. Nunca por los dos: no se cuenta doble.
  // Los avisos del buzón llevan ubicacion '<lugar>_rapido' para saber cuántos se rescatan.
  var GA4 = 'G-NSV2K9N2ZD';
  function ga4Listo() {
    var g = window.google_tag_manager;
    return !!(g && g[GA4]);
  }
  function galleta(nombre) {
    var m = document.cookie.match('(?:^|; )' + nombre + '=([^;]*)');
    return m ? m[1] : '';
  }
  function buzon(datos) {
    try {
      if (window['ga-disable-' + GA4] || !navigator.sendBeacon) return false;
      var ga = galleta('_ga').split('.');
      var cid = ga.length >= 4 ? ga[2] + '.' + ga[3] : '';
      var nuevo = !cid;
      var ahora = Math.floor(Date.now() / 1000);
      if (nuevo) {
        cid = Math.floor(Math.random() * 2147483647) + '.' + ahora;
        // Misma galleta que usa GA4: si la página sigue viva y GA4 carga, reconoce al visitante.
        document.cookie = '_ga=GA1.1.' + cid + '; max-age=63072000; path=/; domain=' +
          location.hostname.replace(/^www\./, '') + '; SameSite=Lax';
      }
      var ses = galleta('_ga_' + GA4.slice(2)).match(/^GS\d\.\d\.s?(\d+)/);
      var q = {
        v: '2', tid: GA4, cid: cid, sid: ses ? ses[1] : String(ahora), sct: '1', seg: '1',
        _p: String(Math.floor(Math.random() * 1e9)), en: 'generate_lead',
        dl: location.href, dr: document.referrer, dt: document.title,
        ul: (navigator.language || '').toLowerCase(),
        'ep.metodo': datos.metodo, 'ep.ubicacion': datos.ubicacion + '_rapido', 'ep.page': datos.page
      };
      if (datos.form_name) q['ep.form_name'] = datos.form_name;
      if (!ses) { q._ss = '1'; q._nsi = '1'; }
      if (nuevo) q._fv = '1';
      var url = 'https://www.google-analytics.com/g/collect?' + Object.keys(q).map(function(k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(q[k] == null ? '' : q[k]);
      }).join('&');
      return navigator.sendBeacon(url);
    } catch (err) { return false; }
  }
  function lead(datos) {
    try {
      datos.page = location.pathname;
      if (!ga4Listo() && buzon(datos)) return;
      window.dataLayer = window.dataLayer || [];
      datos.event = 'generate_lead';
      window.dataLayer.push(datos);
    } catch (err) {}
  }
  document.addEventListener('click', function(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var metodo = (href.indexOf('wa.me') !== -1 || href.indexOf('api.whatsapp') !== -1) ? 'whatsapp'
               : (href.indexOf('tel:') === 0) ? 'llamada' : null;
    if (!metodo) return;
    lead({ metodo: metodo, ubicacion: ubicacion(a) });
  }, true);
  // Formularios: el evento submit solo llega si pasó la validación del navegador.
  document.addEventListener('submit', function(e) {
    var f = e.target;
    if (!f || f.tagName !== 'FORM') return;
    lead({ metodo: 'formulario', ubicacion: ubicacion(f),
           form_name: f.getAttribute('name') || f.id || 'sin_nombre' });
  }, true);
})();
/* FAQ: qué preguntas abre la gente (= dudas reales que conviene responder arriba). */
(function() {
  function push(texto) {
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'faq_open', pregunta: (texto || '').trim().slice(0, 100) });
    } catch (err) {}
  }
  document.addEventListener('toggle', function(e) {
    var d = e.target;
    if (!d || d.tagName !== 'DETAILS' || !d.open) return;
    var s = d.querySelector('summary');
    push(s && s.textContent);
  }, true);
  document.addEventListener('click', function(e) {
    var b = e.target && e.target.closest ? e.target.closest('.faq-question') : null;
    if (!b || b.tagName === 'SUMMARY' || b.getAttribute('aria-expanded') === 'true') return;
    push(b.textContent);
  }, true);
})();
/* Core Web Vitals de visitantes REALES (LCP, CLS, INP), enviados una vez al ocultar la página. */
(function() {
  if (!('PerformanceObserver' in window)) return;
  var lcp = 0, cls = 0, inp = 0, enviado = false;
  var ventana = 0, ini = 0, ult = 0; // CLS = peor ventana (≤5 s, huecos <1 s), como Google
  function obs(tipo, fn, extra) {
    try {
      var o = { type: tipo, buffered: true };
      for (var k in extra) o[k] = extra[k];
      new PerformanceObserver(function(l) { l.getEntries().forEach(fn); }).observe(o);
    } catch (err) {}
  }
  obs('largest-contentful-paint', function(en) { lcp = en.startTime; });
  obs('layout-shift', function(en) {
    if (en.hadRecentInput) return;
    if (ventana && en.startTime - ult < 1000 && en.startTime - ini < 5000) ventana += en.value;
    else { ventana = en.value; ini = en.startTime; }
    ult = en.startTime;
    if (ventana > cls) cls = ventana;
  });
  obs('event', function(en) { if (en.interactionId && en.duration > inp) inp = en.duration; },
      { durationThreshold: 40 });
  function nota(v, bueno, malo) { return v <= bueno ? 'bueno' : v <= malo ? 'mejorable' : 'malo'; }
  function enviar(forzar) {
    if (enviado || (!forzar && document.visibilityState !== 'hidden')) return;
    enviado = true;
    var dl = window.dataLayer = window.dataLayer || [];
    if (lcp) dl.push({ event: 'web_vital', metrica: 'LCP', valor: Math.round(lcp), rating: nota(lcp, 2500, 4000) });
    dl.push({ event: 'web_vital', metrica: 'CLS', valor: Math.round(cls * 1000) / 1000, rating: nota(cls, 0.1, 0.25) });
    if (inp) dl.push({ event: 'web_vital', metrica: 'INP', valor: Math.round(inp), rating: nota(inp, 200, 500) });
  }
  document.addEventListener('visibilitychange', enviar);
  window.addEventListener('pagehide', function() { enviar(true); });
})();
