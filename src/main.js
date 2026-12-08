import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const image = name => `${import.meta.env.BASE_URL}${name}`;
const deliveroo = 'https://deliveroo.it/it/menu/firenze/pisa/azienda-agricola-nocilla-via-della-vecchia-tranvia-98';
const tooGood = 'https://www.toogoodtogo.com/it/find/pisa/aziendaagricolanocilla/groceries/fruttabag-29526627834854624';
const products = [
  { category: 'I FRUTTI', name: 'Agrumi', detail: 'Il sapore del sole.', description: 'Arance, mandarini e clementine: i frutti di stagione che raccontano la nostra terra.', image: 'orange.png', background: '#e4a35f' },
  { category: 'LA DISPENSA', name: 'Creme dolci', detail: 'Piccole cose buone.', description: 'Pistacchio, mandorla e altri sapori siciliani, da scoprire un cucchiaino alla volta.', image: 'cream.png', background: '#b1b886' },
  { category: 'LA NOSTRA TERRA', name: 'Olio EVO', detail: 'L’essenza della Sicilia.', description: 'Dai nostri ulivi, un ingrediente semplice che porta in tavola il carattere del Mediterraneo.', image: 'oil.png', background: '#c5b383' }
];

document.querySelector('#app').innerHTML = `
<header class="header"><a href="#inizio" class="logo" aria-label="Nocilla, torna all'inizio">nocilla<span>AZIENDA AGRICOLA</span></a><nav class="nav" id="nav"><a href="#storia">La nostra storia</a><a href="#sapori">I nostri sapori</a><a href="#bottega">La bottega</a></nav><a class="nav-link" href="${deliveroo}" target="_blank" rel="noopener noreferrer">ORDINA ONLINE <span>↗</span></a><button class="menu-button" aria-label="Apri menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button></header>
<main id="inizio">
<section class="hero"><div class="hero-image" aria-hidden="true"></div><div class="hero-shade"></div><div class="hero-inner"><p class="eyebrow hero-eyebrow">AZIENDA AGRICOLA NOCILLA <span></span> RIBERA / PISA</p><h1><span class="hero-line"><span>Il sole di Ribera.</span></span><span class="hero-line"><span><em>Il cuore a Pisa.</em></span></span></h1><div class="hero-description"><p>La nostra terra, la nostra famiglia, i sapori che amiamo condividere.</p><a href="#storia" class="round-link" aria-label="Scopri la nostra storia">↓</a></div></div><div class="hero-bottom"><span>UNA STORIA DI FAMIGLIA</span><span>SCORRI PER SCOPRIRE</span><span>01 / 04</span></div></section>
<div class="intro-strip"><span>SICILIA DI ORIGINE</span><span>BUONA PER NATURA</span><span>A CASA A PISA</span></div>
<section class="story section" id="storia"><div class="section-heading"><span>01 / LA NOSTRA STORIA</span><span>DA UNA TERRA ALL’ALTRA</span></div><div class="story-layout"><div class="story-title"><p class="eyebrow">RADICI SICILIANE, CUORE TOSCANO</p><h2>Le cose buone<br>fanno <em>strada.</em></h2></div><div class="story-body"><p class="lead">Tra gli agrumeti di Ribera e le strade di Pisa c’è un legame speciale: la nostra famiglia.</p><p>Dal 2019 portiamo a Pisa i sapori della nostra terra. Oggi Marco vi accoglie in bottega, tra frutta di stagione e specialità siciliane da condividere.</p><a class="text-link" href="#bottega">VIENI A TROVARCI <span>↗</span></a></div></div><div class="story-image-wrap"><img src="${image('orchard.jpg')}" alt="Immagine illustrativa di un agrumeto siciliano" loading="lazy"><div class="story-image-caption"><span>LA NOSTRA TERRA</span><strong>Da Ribera,<br>con amore.</strong></div></div><div class="journey"><div><strong>Ribera</strong><span>LE NOSTRE RADICI</span></div><div class="journey-line"><i></i></div><div><strong>Pisa</strong><span>LA NOSTRA BOTTEGA</span></div></div></section>
<section class="products section" id="sapori"><div class="section-heading"><span>02 / I NOSTRI SAPORI</span><span>UN ASSAGGIO DI SICILIA</span></div><div class="products-intro"><div><p class="eyebrow">DA SCOPRIRE, CON CALMA</p><h2>La bontà è<br>nelle <em>cose semplici.</em></h2></div><p>Dai nostri agrumi alle specialità che scegliamo per voi. Un piccolo viaggio tra i sapori della nostra bottega.</p></div><div class="product-showcase"><div class="product-info"><div class="product-top"><span class="product-category"></span><span class="product-number"></span></div><div class="product-text" aria-live="polite"><h3></h3><p class="product-detail"></p><p class="product-description"></p><a class="text-link" href="${deliveroo}" target="_blank" rel="noopener noreferrer">SCOPRI SU DELIVEROO <span>↗</span></a></div><div class="product-navigation"><div class="product-tabs" role="group" aria-label="Seleziona un prodotto"></div><div class="product-arrows"><button class="previous" aria-label="Prodotto precedente">←</button><button class="next" aria-label="Prodotto successivo">→</button></div></div></div><div class="product-image-wrap"><img class="product-image" alt=""></div></div><p class="product-disclaimer">L’assortimento può variare in base alla stagione e alla disponibilità.</p></section>
<section class="selection section" id="dispensa"><div class="section-heading"><span>03 / LA NOSTRA SELEZIONE</span><span>IL GUSTO, IN TUTTE LE SUE FORME</span></div><div class="selection-intro"><div><p class="eyebrow">UNA BOTTEGA, TANTI SAPORI</p><h2>Il piacere<br>di <em>scegliere.</em></h2></div><p>La frutta e la verdura incontrano una dispensa piena di specialità siciliane. Scopri le nostre categorie e lasciati ispirare.</p></div><div class="selection-grid"><a class="selection-card selection-card-large" href="${deliveroo}/?category_id=988935372" target="_blank" rel="noopener noreferrer"><div class="selection-image"><img src="${image('mercato.jpg')}" alt="Frutta e verdura, immagine illustrativa" loading="lazy"></div><div class="selection-caption"><div><span>01 / DAL MERCATO</span><h3>Frutta e verdura</h3><p>Prodotti di stagione, nostri e selezionati.</p></div><span class="selection-arrow" aria-hidden="true">↗</span></div></a><a class="selection-card" href="${deliveroo}/?category_id=988372803" target="_blank" rel="noopener noreferrer"><div class="selection-image"><img src="${image('dispensa.jpg')}" alt="Conserve e marmellate, immagine illustrativa" loading="lazy"></div><div class="selection-caption"><div><span>02 / IN DISPENSA</span><h3>Confetture e conserve</h3><p>La Sicilia da portare in tavola.</p></div><span class="selection-arrow" aria-hidden="true">↗</span></div></a><a class="selection-card" href="${deliveroo}/?category_id=988372804" target="_blank" rel="noopener noreferrer"><div class="selection-image"><img src="${image('cream.png')}" alt="Crema al pistacchio, immagine illustrativa" loading="lazy"></div><div class="selection-caption"><div><span>03 / UN TOCCO DOLCE</span><h3>Creme e specialità</h3><p>Piccoli piaceri da condividere.</p></div><span class="selection-arrow" aria-hidden="true">↗</span></div></a></div><div class="selection-footer"><p>Disponibilità e assortimento possono cambiare.</p><a class="text-link" href="${deliveroo}" target="_blank" rel="noopener noreferrer">ESPLORA LA SELEZIONE SU DELIVEROO <span>↗</span></a></div></section>
<section class="statement"><div class="statement-image" aria-hidden="true"></div><div class="statement-content"><p class="eyebrow">LE COSE CHE CONTANO</p><h2>La terra.<br>Le persone.<br><em>La tavola.</em></h2><p>Un pezzo di Sicilia, da condividere ogni giorno.</p></div></section>
<section class="visit section" id="bottega"><div class="section-heading"><span>04 / LA BOTTEGA</span><span>CI TROVI A PISA</span></div><div class="visit-layout"><div><p class="eyebrow">IL PIACERE DI INCONTRARSI</p><h2>Passa a<br><em>trovarci.</em></h2><p class="visit-intro">La nostra bottega è un piccolo angolo di Sicilia a Pisa. Ti aspettiamo per scegliere insieme qualcosa di buono.</p><a class="button" href="https://www.google.com/maps/search/?api=1&query=Via+Fiorentina+98+Pisa" target="_blank" rel="noopener noreferrer">COME ARRIVARE <span>↗</span></a></div><div class="visit-details"><div><span>DOVE SIAMO</span><p>Via Fiorentina, 98<br>56121 Pisa</p></div><div><span>CONTATTI</span><a href="tel:+393209052364">+39 320 905 2364</a><a href="mailto:az.agricola.nocilla@gmail.com">az.agricola.nocilla@gmail.com</a></div><div><span>ANCHE ONLINE</span><a href="${deliveroo}" target="_blank" rel="noopener noreferrer">Ordina su Deliveroo ↗</a><a href="${tooGood}" target="_blank" rel="noopener noreferrer">Too Good To Go ↗</a></div><small>Chiamaci per informazioni su orari e disponibilità.</small></div></div></section>
</main><footer><div class="footer-main"><div><a class="footer-logo" href="#inizio">nocilla</a><p>La Sicilia, un po’ più vicina.</p></div><div><span>ESPLORA</span><a href="#storia">La storia</a><a href="#sapori">I sapori</a><a href="#bottega">La bottega</a></div><div><span>RESTIAMO IN CONTATTO</span><a href="tel:+393209052364">+39 320 905 2364</a><a href="https://www.facebook.com/azienda.nocilla/" target="_blank" rel="noopener noreferrer">Facebook ↗</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} AZIENDA AGRICOLA NOCILLA</span><span>DA RIBERA A PISA</span></div></footer>`;

const menu = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Apri menu'); }));

const showcase = document.querySelector('.product-showcase');
const productImage = document.querySelector('.product-image');
const tabs = document.querySelector('.product-tabs');
tabs.innerHTML = products.map((p, i) => `<button aria-label="Mostra ${p.name}" aria-pressed="false">0${i + 1}</button>`).join('');
let selected = 0;
function applyProduct(index) {
  selected = (index + products.length) % products.length;
  const p = products[selected];
  showcase.style.setProperty('--product-color', p.background);
  productImage.src = image(p.image);
  productImage.alt = `${p.name}, immagine illustrativa`;
  showcase.querySelector('.product-category').textContent = p.category;
  showcase.querySelector('.product-number').textContent = `0${selected + 1} / 03`;
  showcase.querySelector('h3').textContent = p.name;
  showcase.querySelector('.product-detail').textContent = p.detail;
  showcase.querySelector('.product-description').textContent = p.description;
  tabs.querySelectorAll('button').forEach((button, i) => { button.classList.toggle('active', i === selected); button.setAttribute('aria-pressed', String(i === selected)); });
}
let changing = false;
function changeProduct(index) {
  if (changing || (index + products.length) % products.length === selected) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { applyProduct(index); return; }
  changing = true;
  gsap.timeline({onComplete: () => { changing = false; }}).to(productImage, {opacity: 0, scale: 1.12, rotation: 3, duration: .3, ease: 'power2.in'}).call(() => applyProduct(index)).fromTo(productImage, {opacity: 0, scale: .92, rotation: -3}, {opacity: 1, scale: 1, rotation: 0, duration: .65, ease: 'power3.out'});
}
document.querySelector('.previous').addEventListener('click', () => changeProduct(selected - 1));
document.querySelector('.next').addEventListener('click', () => changeProduct(selected + 1));
tabs.querySelectorAll('button').forEach((button, i) => button.addEventListener('click', () => changeProduct(i)));
applyProduct(0);

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  gsap.timeline({defaults: {ease: 'power3.out'}}).from('.hero-image', {scale: 1.12, duration: 2}, 0).from('.hero-eyebrow', {opacity: 0, y: 20, duration: .8}, .2).from('.hero-line > span', {yPercent: 110, duration: 1.2, stagger: .16}, .3).from('.hero-description, .hero-bottom', {opacity: 0, y: 18, stagger: .15, duration: .9}, .8);
  gsap.to('.hero-image', {yPercent: 18, ease: 'none', scrollTrigger: {trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true}});
  gsap.fromTo('.story-image-wrap', {clipPath: 'inset(0 10% 0 10%)'}, {clipPath: 'inset(0 0% 0 0%)', ease: 'none', scrollTrigger: {trigger: '.story-image-wrap', start: 'top 95%', end: 'center 65%', scrub: 1}});
  gsap.fromTo('.story-image-wrap img', {scale: 1.18}, {scale: 1, ease: 'none', scrollTrigger: {trigger: '.story-image-wrap', start: 'top bottom', end: 'bottom top', scrub: true}});
  gsap.fromTo('.journey-line i', {scaleX: 0}, {scaleX: 1, ease: 'none', scrollTrigger: {trigger: '.journey', start: 'top 90%', end: 'top 60%', scrub: 1}});
  gsap.to('.statement-image', {yPercent: 15, ease: 'none', scrollTrigger: {trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: true}});
  document.querySelectorAll('.story-title, .story-body, .products-intro, .selection-intro, .selection-card, .visit-layout > div').forEach(el => gsap.from(el, {y: 45, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: {trigger: el, start: 'top 85%', once: true}}));
}
