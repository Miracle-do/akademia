// Établissement FSS (Faculté des Sciences de la Santé) : filières, durées d'études, accès aux cours, validation d'identité.
const test = require('node:test');
const assert = require('node:assert/strict');
const c = require('../services/cursus');
const progressStore = require('../services/progressService');

const FSS_PROGRAMMES = { KINE: 3, NUTRI: 3, ESAS: 3, MED: 7, PHARMA: 6 };

test('FSS : établissement et 5 filières déclarés avec leur durée d’études', () => {
  assert.ok(c.INSTITUTIONS.fss, 'établissement fss absent de cursus.json');
  for (const [id, years] of Object.entries(FSS_PROGRAMMES)) {
    assert.equal(c.institutionFor(id), 'fss', `${id} doit appartenir à la FSS`);
    assert.deepEqual(c.anneesFor(id), Array.from({ length: years }, (_, i) => i + 1), `${id} : ${years} ans`);
    assert.equal(c.themeFor(id, 1, null), 'fss');
  }
  assert.equal(c.MAX_ANNEE, 7);
});

test('les établissements existants (ENEAM, GAZA) ne changent pas', () => {
  assert.equal(c.institutionFor('IG'), 'eneam');
  assert.equal(c.institutionFor('GAZA'), 'gaza-formation');
  assert.deepEqual(c.anneesFor('IG'), [1, 2, 3]);
  assert.equal(c.themeFor('GAZA', 1, null), 'marine-or');
});

test('années : 1 à 7 acceptées, le reste retombe sur 3 ; validité selon la filière', () => {
  assert.equal(c.normalizeAnnee(7), 7);
  assert.equal(c.normalizeAnnee('MED5'), 5);
  assert.equal(c.normalizeAnnee(8), 3);
  assert.equal(c.normalizeAnnee(0), 3);
  assert.equal(c.normalizeAnnee(undefined), 3);
  assert.equal(c.isValidAnnee(7, 'MED'), true);
  assert.equal(c.isValidAnnee(7, 'PHARMA'), false, '7e année inexistante en Pharmacie');
  assert.equal(c.isValidAnnee(4, 'KINE'), false);
  assert.equal(c.isValidAnnee(4, 'IG'), false);
  assert.equal(c.isValidAnnee('3', 'IG'), true);
  assert.equal(c.isValidAnnee('abc', 'MED'), false);
  assert.equal(c.isValidAnnee(7), true, 'sans filière : 1 à 7');
});

test('Médecine 1 : les modules ciblés « MED1 » ne sont visibles que de cette classe', () => {
  assert.equal(c.classCode('MED', 1), 'MED1');
  assert.deepEqual(c.accessCodes('MED', 1), ['MED1']);
  const mod = { cursus: ['MED1'] };
  assert.ok(c.moduleVisibleFor(mod, 'MED', 1, null));
  assert.ok(!c.moduleVisibleFor(mod, 'MED', 2, null));
  assert.ok(!c.moduleVisibleFor(mod, 'PHARMA', 1, null));
  assert.ok(!c.moduleVisibleFor(mod, 'IG', 3, 'ARI'));
  // et inversement : un module IG3 reste invisible aux étudiants de la FSS
  assert.ok(!c.moduleVisibleFor({ cursus: ['IG3'] }, 'MED', 1, null));
});

test('identité : une 7e année est valide en Médecine, refusée ailleurs', () => {
  const ok = progressStore.validateIdentity({ programme: 'MED', annee: 7 });
  assert.deepEqual({ p: ok.programme, a: ok.annee, t: ok.theme }, { p: 'MED', a: 7, t: 'fss' });
  assert.equal(progressStore.validateIdentity({ programme: 'PHARMA', annee: 6 }).annee, 6);
  assert.throws(() => progressStore.validateIdentity({ programme: 'PHARMA', annee: 7 }), /Année invalide pour cette filière \(1 à 6\)/);
  assert.throws(() => progressStore.validateIdentity({ programme: 'KINE', annee: 4 }), /Année invalide/);
  assert.throws(() => progressStore.validateIdentity({ programme: 'GRH', annee: 4 }), /Année invalide/);
  assert.throws(() => progressStore.validateIdentity({ programme: 'XYZ', annee: 1 }), /Filière inconnue/);
});

test('identité : changer de filière sans changer d’année ne doit pas produire une classe impossible', () => {
  // MED6 → IG sans nouvelle année : IG6 n’existe pas
  assert.throws(() => progressStore.validateIdentity({ programme: 'IG' }, { programme: 'MED', annee: 6 }), /Année invalide pour cette filière/);
  // MED2 → PHARMA : 2 existe en Pharmacie, accepté
  assert.equal(progressStore.validateIdentity({ programme: 'PHARMA' }, { programme: 'MED', annee: 2 }).annee, 2);
  // MED6 → PHARMA avec année explicite 5 : accepté
  assert.equal(progressStore.validateIdentity({ programme: 'PHARMA', annee: 5 }, { programme: 'MED', annee: 6 }).annee, 5);
  // comptes existants : année seule (sans filière) validée avec la filière actuelle
  assert.equal(progressStore.validateIdentity({ annee: 5 }, { programme: 'MED', annee: 1 }).annee, 5);
  assert.throws(() => progressStore.validateIdentity({ annee: 5 }, { programme: 'IG', annee: 3, filiere: 'ARI' }), /Année invalide/);
});

for (const moduleId of ['physiologie-med1', 'biochimie-med1', 'biologie-cellulaire-med1', 'genetique-med1']) {
  test(`module « ${moduleId} » : visible uniquement des étudiants de Médecine 1, contenu cohérent`, () => {
    const fs = require('node:fs');
    const path = require('node:path');
    const dir = path.join(__dirname, '..', '..', 'frontend', 'content', 'modules', moduleId);
    const mod = JSON.parse(fs.readFileSync(path.join(dir, 'module.json'), 'utf8'));
    assert.deepEqual(mod.cursus, ['MED1']);
    assert.ok(c.moduleVisibleFor(mod, 'MED', 1, null));
    for (const [prog, annee] of [['MED', 2], ['PHARMA', 1], ['KINE', 1], ['IG', 3], ['GRH', 1]]) {
      assert.ok(!c.moduleVisibleFor(mod, prog, annee, null), `${prog}${annee} ne doit pas voir ce module`);
    }
    // chaque chapitre a son fichier ; chaque QCM pointe vers un chapitre existant et a une bonne réponse valide
    const chapters = new Set(mod.chapters.map((ch) => ch.id));
    for (const ch of mod.chapters) assert.ok(fs.existsSync(path.join(dir, 'chapters', ch.file)), `${ch.file} manquant`);
    const quiz = JSON.parse(fs.readFileSync(path.join(dir, 'quiz.json'), 'utf8'));
    assert.ok(quiz.length >= 24);
    const ids = new Set();
    for (const q of quiz) {
      assert.ok(!ids.has(q.id), `${q.id} en double`); ids.add(q.id);
      assert.ok(chapters.has(q.chapter), `${q.id} : chapitre inconnu`);
      assert.ok(q.options.length === 4 && q.answer >= 0 && q.answer < 4, `${q.id} : réponse invalide`);
      assert.equal(new Set(q.options).size, 4, `${q.id} : options en double`);
      assert.ok(q.explain && q.explain.length > 30, `${q.id} : explication manquante`);
    }
  });
}
