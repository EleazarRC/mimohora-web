/* MimoHora · analítica con Umami Cloud (LEEME.md, «Analítica»).
 *
 * ES EL ÚNICO SITIO QUE HAY QUE TOCAR: pega el «Website ID» de Umami del sitio mimohora.com
 * (son 36 letras y números con guiones, como 1a2b3c4d-1111-2222-3333-444455556666).
 *
 *   - Mientras ponga PON-AQUI-EL-ID (o el ID esté mal pegado), no se carga nada.
 *   - Solo cuenta en mimohora.com (y www): en local y en pruebas no se carga.
 *   - La demo está en la misma web (mimohora.com/demo/), así que cuenta con el mismo ID.
 *     Si se quiere contar aparte, pon otro ID en UMAMI_ID_DEMO.
 *   - Umami no usa cookies ni guarda la IP: no hace falta banner (cookies.html lo explica).
 *
 * Los clics se miden con data-umami-event en los enlaces y botones (WhatsApp, demo, llamar, correo).
 */
var UMAMI_ID = 'PON-AQUI-EL-ID';

// Opcional: un sitio aparte en Umami para la demo (mimohora.com/demo/). Si se deja así, usa el de arriba.
var UMAMI_ID_DEMO = '';

(function () {
  'use strict';
  var h = location.hostname.replace(/^www\./, '');
  if (h !== 'mimohora.com') return;
  var demo = /^\/demo(\/|$)/.test(location.pathname);
  var id = demo && UMAMI_ID_DEMO ? UMAMI_ID_DEMO : UMAMI_ID;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return;
  if (document.querySelector('script[data-website-id]')) return;
  var s = document.createElement('script');
  s.src = 'https://cloud.umami.is/script.js';
  s.defer = true;
  s.setAttribute('data-website-id', id);
  s.setAttribute('data-domains', 'mimohora.com,www.mimohora.com');
  document.head.appendChild(s);
})();
