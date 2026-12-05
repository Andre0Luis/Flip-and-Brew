import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LATEST_RELEASE, RELEASES, shouldShowWhatsNew } from './whatsNew';
import { dictionaries, LANGS } from '@/i18n';

const base = { onboarded: true, tutorialDone: true };

test('mostra para quem atualizou e ainda não viu esta versão', () => {
  assert.equal(shouldShowWhatsNew({ ...base, seenRelease: null }), true);
  assert.equal(shouldShowWhatsNew({ ...base, seenRelease: undefined }), true);
  assert.equal(shouldShowWhatsNew({ ...base, seenRelease: 'r0' }), true);
});

test('não mostra de novo para quem já viu', () => {
  assert.equal(shouldShowWhatsNew({ ...base, seenRelease: LATEST_RELEASE }), false);
});

test('não mostra antes da introdução nem durante o tutorial', () => {
  assert.equal(shouldShowWhatsNew({ onboarded: false, tutorialDone: true, seenRelease: null }), false);
  assert.equal(shouldShowWhatsNew({ onboarded: true, tutorialDone: false, seenRelease: null }), false);
});

test('toda novidade tem título e texto nos três idiomas', () => {
  for (const r of RELEASES) {
    assert.ok(r.items.length > 0, `${r.id}: sem itens`);
    for (const l of LANGS) {
      const d = dictionaries[l] as Record<string, string>;
      for (const k of r.items) {
        assert.ok(d[`${k}.title`]?.trim(), `${l}: ${k}.title`);
        assert.ok(d[`${k}.body`]?.trim(), `${l}: ${k}.body`);
      }
    }
  }
});

test('os ids das novidades não se repetem', () => {
  assert.equal(new Set(RELEASES.map((r) => r.id)).size, RELEASES.length);
});
