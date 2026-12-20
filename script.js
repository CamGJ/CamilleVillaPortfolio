// Affiche un site dans la page, seulement quand on le demande.
// Rien n'est chargé (ni cookie, ni traceur) avant le clic.
document.querySelectorAll('.bouton[data-site]').forEach(bouton => {
  const vue = document.getElementById(bouton.dataset.cible);
  const image = vue.querySelector('img');
  const texteInitial = bouton.textContent;

  bouton.hidden = false;
  bouton.setAttribute('aria-controls', vue.id);

  bouton.addEventListener('click', () => {
    const ouverte = vue.querySelector('iframe');

    if (ouverte) {
      ouverte.remove();
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = bouton.dataset.site;
      iframe.title = `Site de ${bouton.dataset.nom}`;
      // Le site affiché ne peut pas rediriger le portfolio.
      iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms allow-popups');
      vue.append(iframe);
    }

    if (image) image.hidden = !ouverte;
    else vue.hidden = Boolean(ouverte);

    bouton.textContent = ouverte ? texteInitial : 'Fermer le site';
    bouton.setAttribute('aria-expanded', String(!ouverte));
    vue.scrollIntoView({ block: 'nearest' });
  });
});

// Indique dans le menu la section en cours de lecture.
const liens = [...document.querySelectorAll('.menu nav a')];
const sections = liens.map(lien => document.querySelector(lien.hash));
const barre = document.querySelector('.menu nav');
let actif = liens[0];

// La pastille glisse d'une section à l'autre.
const pastille = document.createElement('span');
pastille.className = 'pastille';
barre.querySelector('ul').append(pastille);

function placerPastille() {
  pastille.style.width = `${actif.offsetWidth}px`;
  pastille.style.height = `${actif.offsetHeight}px`;
  pastille.style.transform = `translate(${actif.offsetLeft}px, ${actif.offsetTop}px)`;
}

function suivreLecture() {
  const repere = innerHeight * 0.35;
  const enBas = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let i = sections.findLastIndex(section => section.getBoundingClientRect().top <= repere);
  if (enBas) i = sections.length - 1;

  const lien = liens[Math.max(i, 0)];
  if (lien === actif) return;
  actif.removeAttribute('aria-current');
  lien.setAttribute('aria-current', 'true');
  actif = lien;
  placerPastille();
  // Sur téléphone, garde la section active visible dans la barre.
  barre.scrollLeft = lien.offsetLeft - (barre.clientWidth - lien.offsetWidth) / 2;
}

addEventListener('scroll', suivreLecture, { passive: true });
addEventListener('resize', () => { suivreLecture(); placerPastille(); });
document.fonts.ready.then(placerPastille);
placerPastille();
suivreLecture();

// Fait apparaître les éléments quand ils entrent dans l'écran.
const observateur = new IntersectionObserver(entrees => {
  entrees.filter(entree => entree.isIntersecting).forEach((entree, i) => {
    entree.target.style.setProperty('--retard', `${i * 70}ms`);
    entree.target.classList.add('visible');
    observateur.unobserve(entree.target);
  });
}, { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.titre, .projet, .postes li, .outils > div, .contact .wrap > *')
  .forEach(element => { element.classList.add('apparait'); observateur.observe(element); });

// Les feuilles ne bougent que lorsqu'elles sont à l'écran.
const feuilles = document.querySelector('.feuilles');
new IntersectionObserver(([entree]) => feuilles.classList.toggle('pause', !entree.isIntersecting)).observe(feuilles);

// Fait pousser la tige de la partie Expérience.
// En largeur elle pousse d'un trait, sur téléphone elle suit le défilement.
const frise = document.querySelector('.frise');
const plantes = [...frise.querySelectorAll('.frise__plante')];
const postes = [...frise.querySelectorAll('li')];
let pousse = 0;
let dernier = 0;

function pousser(maintenant) {
  const { top, height } = frise.getBoundingClientRect();
  const visible = plantes.find(plante => plante.getClientRects().length);
  const large = visible.classList.contains('frise__plante--large');
  const cible = large
    ? Number(top < innerHeight * 0.6)
    : Math.min((innerHeight * 0.75 - top) / height, 1);

  if (cible <= pousse) { dernier = 0; return; }
  const ecoule = dernier ? Math.min(maintenant - dernier, 50) : 16;
  dernier = maintenant;
  pousse = Math.min(pousse + ecoule / (large ? 3600 : 2400), cible);

  frise.style.setProperty('--pousse', pousse);
  plantes.forEach(plante => plante.querySelectorAll('[data-p]').forEach(element =>
    element.classList.toggle('eclos', pousse >= element.dataset.p)));
  visible.querySelectorAll('.frise__feuille').forEach((feuille, i) =>
    postes[i].classList.toggle('eclos', pousse >= feuille.dataset.p));
  requestAnimationFrame(pousser);
}

function reveillerTige() {
  if (!dernier && pousse < 1) requestAnimationFrame(pousser);
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  frise.classList.add('a-pousser');
  addEventListener('scroll', reveillerTige, { passive: true });
  addEventListener('resize', reveillerTige);
  reveillerTige();
}
