import test from 'node:test';
import assert from 'node:assert/strict';
import { source } from './qa-round2-loader.mjs';

// The pick list holds at most 200 collectors, so a search must go to the
// server, or a collector past the first 200 (A to Z) can never be found.
test('the collection collector picker searches the server, by name or phone', () => {
  assert.match(
    source('lib/api/collectors.ts'),
    /\/collectors\/selection\$\{queryString\(\{ q: q \|\| undefined \}\)\}/
  );
  const dialog = source('components/dialogs/collection-dialog.tsx');
  assert.match(dialog, /onSearch=\{setCollectorQuery\}/);
  assert.match(
    dialog,
    /useCollectorSelection\(\s*useDebounced\(collectorQuery/
  );
  // The server matches "063…" to "+27 63…", so the list must not filter again.
  assert.match(
    source('components/form-fields.tsx'),
    /filter=\{onSearch \? null : undefined\}/
  );
});
