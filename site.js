/* Affiche le contenu de contenu.js et gère les onglets. Rien à modifier ici. */
{
  const P = window.PORTFOLIO || {};
  const brouillon = P.brouillon !== false;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const plein = v => v === 0 ? false : Array.isArray(v) ? v.length > 0 : v !== null && v !== undefined && String(v).trim() !== '';
  const url = u => /^(https?:|mailto:)/i.test(u) ? u : 'https://' + u;
  const doc = f => /^https?:/i.test(f) ? f : '' + encodeURIComponent(f);
  const paras = t => esc(t).split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  let manquants = 0;

  // Contenu si rempli ; sinon consigne en brouillon, et rien en version jury.
  const bloc = (valeur, html, consigne) => {
    if (plein(valeur)) return html();
    manquants++;
    return brouillon ? `<div class="manque"><b>À compléter.</b> ${esc(consigne)}</div>` : '';
  };
  // Un bloc entier disparaît en version jury s'il est vide.
  const poser = (id, valeur, html, consigne) => {
    const el = document.getElementById(id);
    el.innerHTML = bloc(valeur, html, consigne);
    if (!el.innerHTML) (el.closest('[data-masquable]') || el).hidden = true;
  };
  const fiches = (liste, champs, titre) => () => '<div class="fiches">' + liste.map(x =>
    `<div class="fiche"><h3>${esc(titre(x))}</h3><dl>${
      champs.filter(([k]) => plein(x[k])).map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(x[k])}</dd></div>`).join('')
    }</dl>${plein(x.fichier) ? `<a href="${esc(doc(x.fichier))}">Lire le document</a>` : ''}${
      plein(x.lien) ? ` <a href="${esc(url(x.lien))}">Voir en ligne</a>` : ''}</div>`).join('') + '</div>';
  const joint = (...v) => v.filter(plein).join(', ');
  const liste = l => () => '<ul class="simple">' + l.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>';

  const I = P.identite || {}, D = P.documents || {}, C = P.competences || {}, T = P.tests || {};
  const nom = [I.prenom, I.nom].filter(plein).join(' ') || 'Mon e-portfolio';
  document.querySelectorAll('[data-nom]').forEach(e => e.textContent = nom);
  const titreSite = `${nom}, e-portfolio`;
  document.title = titreSite;

  poser('photo', I.photo, () => `<img class="photo" src="${esc(encodeURIComponent(I.photo))}" alt="Portrait de ${esc(nom)}">`,
    'Ta photo, sobre et récente (identite.photo).');
  if (!plein(I.photo) && !brouillon) $('#photo').parentElement.style.gridTemplateColumns = 'minmax(0,1fr)';
  poser('presentation', P.presentation, () => paras(P.presentation),
    "Ta présentation en 3 ou 4 phrases : d'où tu viens, ton parcours avant l'N7, pourquoi l'ingénierie (presentation).");
  poser('declic', P.declic, () => paras(P.declic),
    "Le moment réel qui t'a donné envie de travailler sur les réseaux : un cours, un TP, une panne, un chantier (declic).");
  const liens = [
    plein(D.cvFr) && [doc(D.cvFr), 'CV en français'], plein(D.cvEn) && [doc(D.cvEn), 'CV in English'],
    plein(I.linkedin) && [url(I.linkedin), 'LinkedIn'], plein(I.video) && [url(I.video), 'Video pitch'],
    plein(I.email) && ['mailto:' + I.email, I.email]].filter(Boolean);
  poser('liens', liens.length === 5 ? 'ok' : '', () => '', 'Nom, e-mail, LinkedIn, vidéo de 2-3 minutes et CV (identite et documents).');
  if (liens.length) {
    const h = '<p class="actions">' + liens.map(([u, t]) => `<a class="bouton b" href="${esc(u)}">${esc(t)}</a>`).join('') + '</p>';
    $('#liens').innerHTML = h + $('#liens').innerHTML; $('#liens').hidden = false;
  }
  if (!plein(I.nom)) manquants++;

  poser('techniques', C.techniques, () => liste(C.techniques)(), 'Tes logiciels, langages et méthodes, seulement ceux que tu maîtrises.');
  poser('humaines', C.humaines, () => liste(C.humaines)(), 'Tes qualités, chacune avec une preuve.');
  poser('langues', C.langues, () => liste(C.langues)(), 'Tes langues et tes scores. Le niveau B2+ en anglais est exigé.');
  const tests = [['MBTI', T.mbti], ['Rôles en équipe (Belbin)', T.belbin]].filter(x => plein(x[1]));
  if (tests.length) $('#tests').innerHTML = '<div class="fiches">' + tests.map(([t, v]) => `<div class="fiche"><h3>${t}</h3>${paras(v)}</div>`).join('') + '</div>';
  else $('#tests').closest('[data-masquable]').hidden = true; // tests facultatifs
  poser('parcours', P.parcours, () => fiches(P.parcours, [['dates', 'Dates'], ['texte', 'Formation']], x => x.titre)(), 'Tes études (parcours).');
  poser('cours', P.coursPreferes, () => fiches(P.coursPreferes, [['texte', 'Le lien avec mon projet']], x => x.titre)(),
    'Deux ou trois cours ou TP du S7 Énergie que tu as aimés, et leur lien avec les réseaux (coursPreferes).');
  poser('projets', P.projets, () => fiches(P.projets, [['contexte', 'Contexte'], ['role', 'Mon rôle'], ['methode', 'Méthode'], ['resultat', 'Résultat'], ['lecon', "Ce que j'ai appris"], ['pont', 'Le lien avec mon projet']], x => x.titre)(),
    'Deux ou trois projets techniques : contexte, ton rôle, méthode, résultat chiffré, leçon (projets).');
  poser('mentors', P.mentors, () => '<div class="fiches">' + P.mentors.map(m => {
    const trous = [['date', 'la date'], ['appris', "ce que tu as appris"], ['impact', 'ce que cela change dans ton projet']].filter(([k]) => !plein(m[k]));
    const champs = [['date', "Date de l'échange"], ['interet', 'Le lien avec mon projet'], ['appris', "Ce que j'ai appris"], ['impact', 'Ce que cela change dans mon projet']];
    const trou = trous.length ? bloc('', null, 'À écrire toi-même : ' + trous.map(x => x[1]).join(', ') + '.') : '';
    return `<div class="fiche"><h3>${esc(joint(m.nom, m.poste, m.entreprise))}</h3><dl>${champs.filter(([k]) => plein(m[k])).map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(m[k])}</dd></div>`).join('')}</dl>${
      plein(m.fichier) ? `<a href="${esc(doc(m.fichier))}">Lire le compte rendu</a>` : ''}${trou && `<div class="bas">${trou}</div>`}</div>`;
  }).join('') + '</div>', "Trois entretiens au minimum avec des ingénieurs (mentors).");

  // Textes proposés : signalés en brouillon, cachés au jury tant que confirme n'est pas à true.
  const aConfirmer = x => { if (x.confirme === true) return ''; manquants++; return '<p class="confirmer">À confirmer ou à corriger</p>'; };
  const motifs = (P.motivations || []).filter(m => m.confirme === true || brouillon);
  $('#motivations').innerHTML = motifs.length ? '<div class="fiches">' + motifs.map(m =>
    `<div class="fiche"><h3>${esc(m.titre)}</h3><p>${esc(m.texte)}</p>${aConfirmer(m)}</div>`).join('') + '</div>' : '';
  const E = P.entreprise || {};
  if (plein(E.idee) && (E.confirme === true || brouillon)) $('#entreprise').innerHTML =
    `<p class="citation">${esc(E.idee)}</p>${aConfirmer(E)}<ul class="simple">${(E.etapes || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  else $('#entreprise').closest('[data-masquable]').hidden = true;
  const V = P.visite || {};
  if (plein(V.entreprise)) {
    const infos = [['date', 'Date'], ['lieu', 'Lieu'], ['vu', "Ce que j'ai vu"], ['echange', "Ce que j'ai retenu de l'échange"]];
    const vides = infos.filter(([k]) => !plein(V[k])).map(x => x[1].toLowerCase());
    $('#visite').innerHTML = `<div class="pile"><p class="lead">${esc(V.resume)}</p><div class="fiche"><dl>${
      infos.filter(([k]) => plein(V[k])).map(([k, l]) => `<div><dt>${l}</dt><dd>${esc(V[k])}</dd></div>`).join('')}</dl>${
      vides.length ? bloc('', null, 'À écrire toi-même : ' + vides.join(', ') + ' (visite).') : ''}</div></div>` +
      (V.confirme === true || brouillon ? `<div class="pile"><h3>Ce que j'en tire pour mon projet</h3>${(V.bilan || []).map(x => `<p>${esc(x)}</p>`).join('')}${aConfirmer(V)}</div>` : '');
    if (!$('#visite dl').children.length && !brouillon) $('#visite .fiche').remove();
  } else $('#visite').closest('[data-masquable]').hidden = true;
  if (!plein(P.declicExemple)) { manquants++; if (brouillon) $('#declic').innerHTML += '<div class="manque"><b>À compléter.</b> Un exemple précis : quel cours ou TP, quelle notion, ce qui t’a plu (declicExemple).</div>'; }
  else $('#declic').innerHTML += paras(P.declicExemple);
  poser('stages', P.stages, () => fiches(P.stages, [['dates', 'Dates'], ['mission', 'Mission'], ['resultat', 'Résultat'], ['lecon', "Ce que j'ai appris"], ['pont', 'Le lien avec mon projet']], x => joint(x.titre, x.entreprise))(),
    'Ton stage S6 et tes autres expériences : mission, résultat, leçon (stages).');
  poser('mobilites', P.mobilite, () => fiches(P.mobilite, [['dates', 'Dates'], ['semaines', 'Semaines'], ['statut', 'Statut'], ['apport', 'Ce que cela m’apporte']], x => joint(x.quoi, x.lieu))(),
    'Tes séjours faits, confirmés ou prévus, avec dates et nombre de semaines (mobilite).');
  poser('engagements', P.engagements, () => fiches(P.engagements, [['dates', 'Dates'], ['heures', 'Heures'], ['action', "Ce que j'ai fait"], ['competences', 'Compétences développées'], ['odd', 'Objectif de développement durable']], x => joint(x.titre, x.structure))(),
    'Tes actions bénévoles, avec les heures et les attestations (engagements).');
  if (brouillon && (P.engagements || []).some(e => !e.heures || !plein(e.dates))) {
    manquants++;
    $('#engagements').innerHTML += '<div class="manque bas"><b>À compléter.</b> Dates, heures, association et compétences développées pour chaque action (engagements).</div>';
  }
  poser('activites', P.activites, () => fiches(P.activites, [['texte', 'En quelques mots']], x => x.titre)(),
    "Sport, associations, musique, lecture : ce que tu fais vraiment et ce que cela t'apporte (activites).");
  poser('merci', P.remerciements, () => paras(P.remerciements), "Les personnes qui t'ont aidé à construire ce projet (remerciements).");

  const jauge = (id, items, champ, but, unite, filtre) => {
    const total = (items || []).filter(filtre).reduce((s, x) => s + (Number(x[champ]) || 0), 0);
    if (!total) return;
    document.getElementById(id).innerHTML = `<div class="jauge"><p><span>${total} ${unite}</span><span>objectif ${but}</span></p><div><i style="width:${Math.min(100, total / but * 100)}%"></i></div></div>`;
  };
  jauge('jaugeMob', P.mobilite, 'semaines', 17, 'semaines faites ou planifiées', () => true);
  jauge('jaugeRse', P.engagements, 'heures', 40, 'heures', () => true);
  const docs = [['cvFr', 'CV en français'], ['cvEn', 'CV en anglais'], ['lettre', 'Lettre de motivation en français'], ['lettreEn', 'Lettre de motivation en anglais'], ['offre', "Offre de stage choisie : National HVDC Centre"],
    ['diapos', 'Diapositives du jury PPP'], ['rapportStage', 'Rapport de stage S6'], ['certificatMjg', 'Certificat My Job Glasses']];
  const visibles = docs.filter(([k]) => { if (!plein(D[k])) manquants++; return plein(D[k]) || brouillon; });
  $('#docs').innerHTML = visibles.map(([k, l]) => plein(D[k])
    ? `<li><a href="${esc(doc(D[k]))}">${l}</a></li>` : `<li><span>${l}</span><span class="vide">à ajouter</span></li>`).join('');
  if (!visibles.length) $('#docs').closest('[data-masquable]').hidden = true;

  // En version jury, on retire les blocs et les boutons qui ne mènent à rien.
  if (!plein(P.presentation) && !liens.length && !plein(I.photo) && !brouillon) $('#photo').closest('section').hidden = true;
  if (!brouillon) {
    if (![C.techniques, C.humaines, C.langues].some(plein)) $('#competences').hidden = true;
    if (!plein(P.engagements)) $('#introRse').hidden = true;
  }
  document.querySelectorAll('.actions a[href^="#"]').forEach(a => { if (document.getElementById(a.hash.slice(1))?.hidden) a.remove(); });

  // En version jury, un onglet sans aucun contenu personnel est retiré du menu.
  if (!brouillon) {
    if (!plein(P.activites)) $('nav a[href="#activites-page"]').remove();
  } else {
    const b = $('#barre'); b.hidden = false;
    b.textContent = `Brouillon : ${manquants} éléments à compléter dans contenu.js`;
  }

  // Onglets : chaque page a sa propre adresse, par exemple .../#projet
  const pages = [...document.querySelectorAll('main>article')];
  const aller = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    const cible = h && document.getElementById(h);
    const page = cible ? (cible.closest('main>article') || pages[0]) : pages[0];
    pages.forEach(p => p.classList.toggle('ici', p === page));
    document.querySelectorAll('nav a').forEach(a =>
      a.hash === '#' + page.id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = page === pages[0] ? titreSite : `${page.dataset.titre} | ${nom}`;
    if (cible && cible !== page) cible.scrollIntoView(); else window.scrollTo({ top: 0, behavior: 'instant' });
  };
  history.scrollRestoration = 'manual';
  addEventListener('hashchange', aller);
  aller();
  addEventListener('load', aller); // recale la page une fois la police et l'image chargées
}
